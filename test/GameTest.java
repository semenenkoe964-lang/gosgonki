import java.io.IOException;
import java.nio.file.*;
import java.time.*;
import java.util.*;

public final class GameTest {
    static final long NOW = LocalDate.of(2026, 12, 25).atTime(12,0)
        .atZone(ZoneId.systemDefault()).toInstant().toEpochMilli();
    static final long DAY = 86_400_000L;
    static int checks;
    static void expect(boolean ok, String message) {
        checks++;
        if (!ok) throw new AssertionError(message);
    }

    static String act(Game g,int profile,String cmd,int arg,long now) throws IOException {
        return g.action(profile,g.new Driver(profile).get("version"),cmd,arg,now);
    }
    static void denied(Game g,String cmd,int arg,long now) throws Exception {
        Properties before = (Properties)g.db.clone();
        try {
            act(g,0,cmd,arg,now);
            throw new AssertionError("Unexpected action: " + cmd + " " + arg);
        } catch (IllegalArgumentException ex) {
            expect(g.db.equals(before), "Failed action changed profile: " + cmd);
        }
    }
    static final class Roll extends Random {
        int roll;
        @Override public int nextInt(int bound) { return roll; }
    }

    static void testRace(Path file) throws Exception {
        var roll = new Roll();
        var g = new Game(file,roll);
        var d = g.new Driver(0);
        int friend=Game.BOTS.length+1;
        expect(d.rank()==1 && d.owns(0) && d.style(0)==7 && d.stats(0)[0]==27,"Starter");
        expect(Race.chance(100,100)==50 && Race.chance(101,100)>50,"Rating");
        expect(Race.chance(1,1000)==5 && Race.chance(1000,1)==95,"Upsets");
        expect(Race.prize(1,2)==750 && Race.prize(1,1)==500 && Race.prize(2,1)==300,"Prize");
        denied(g,"race",Game.BOTS.length,NOW);
        denied(g,"race",-1,NOW);
        denied(g,"race",999,NOW);
        act(g,1,"upgrade",0,NOW);
        expect(d.rival(friend).rating()>d.stats(0)[3],"Local garage");
        expect(d.rival(friend).power()==36 && d.rival(0).power()==27,"Opponent engine upgrades");
        String state=act(g,0,"race",friend,NOW);
        expect(state.contains("\"won\":true") && d.get("cash")==3500 && d.get("wins")==1,"Victory");
        expect(d.fuel(NOW)==11 && d.remaining(friend,NOW)==2,"Cost");
        expect(g.new Driver(1).get("runs")==0,"Opponent profile changed");
        denied(g,"race",friend,NOW+10);
        try {
            g.action(0,0,"race",friend,NOW+2100);
            throw new AssertionError("Replay");
        } catch(IllegalArgumentException e) {
            expect(d.get("runs")==1 && d.fuel(NOW+2100)==11,"Replay changed state");
        }
        roll.roll=99;
        act(g,0,"race",friend,NOW+2200);
        expect(d.get("wins")==1 && d.get("runs")==2 && d.get("cash")==3500,"Loss");
        act(g,0,"race",friend,NOW+4500);
        denied(g,"race",friend,NOW+6600);
        expect(d.remaining(friend,NOW+DAY)==3,"Next day");
        expect(d.fuel(NOW+Game.REFILL-1)==9 && d.fuel(NOW+Game.REFILL)==10,"Partial recovery");
        var restored=new Game(file,roll);
        var old=restored.new Driver(0);
        expect(old.get("runs")==3 && old.fuel(NOW+Game.REFILL*3L)==12,"Offline recovery");
        expect(old.remaining(friend,NOW)==0 && old.get("log2")==1000*(friend+1)+500,"History");
        act(restored,0,"race",friend,NOW+DAY);
        expect(old.remaining(friend,NOW+DAY)==2,"Reset counter");
    }

    static void testEconomy(Path file) throws Exception {
        var g=new Game(file,new Roll());
        var d=g.new Driver(0);
        denied(g,"upgrade",7,NOW);
        denied(g,"select",1,NOW);
        denied(g,"sell",0,NOW);
        denied(g,"buy",1,NOW);
        denied(g,"style",87,NOW);
        denied(g,"style",-1,NOW);
        denied(g,"refuel",0,NOW);
        denied(g,"exchange",0,NOW);
        denied(g,"exchange",-1,NOW);
        denied(g,"exchange",3,NOW);
        denied(g,"exchange",Integer.MAX_VALUE,NOW);
        act(g,0,"exchange",1,NOW);
        expect(d.get("cash")==5000 && d.get("gold")==1,"Exchange");
        try {
            g.action(0,0,"exchange",1,NOW);
            throw new AssertionError("Exchange replay");
        } catch(IllegalArgumentException ex) {
            expect(d.get("cash")==5000 && d.get("gold")==1,"Duplicate exchange");
        }
        act(g,0,"style",21317,NOW);
        expect(d.style(0)==21317 && d.get("cash")==2200 && d.stats(0)[3]==100,"Appearance");
        act(g,0,"upgrade",0,NOW);
        expect(d.stats(0)[3]==113 && d.stats(0)[0]==36 && d.get("cash")==1350,"Upgrade");
        denied(g,"upgrade",0,NOW);
        denied(g,"style",22337,NOW);
        act(g,0,"bonus",-1,NOW);
        denied(g,"bonus",-1,NOW);
        for(int i=1;i<5;i++)act(g,0,"bonus",-1,NOW+DAY*i);
        expect(d.get("gold")==4 && d.get("cash")==3350,"Daily gifts");
        long start=NOW+DAY*5;
        for(int i=0;i<12;i++)act(g,0,"race",i,start+2000*i);
        expect(d.get("gold")==8 && d.rank()==3 && d.fuel(start+25000)==0,"Level unlocks");
        denied(g,"race",1,start+25000);
        act(g,0,"refuel",0,start+25500);
        expect(d.fuel(start+25501)==12 && d.get("gold")==7,"Refuel");
        act(g,0,"exchange",3,start+25600);
        int cash=d.get("cash");
        act(g,0,"buy",1,start+26000);
        expect(d.current()==1 && d.part(1,0)==0 && d.get("cash")==cash-9200,"Buy");
        denied(g,"buy",1,start+27000);
        act(g,0,"select",0,start+28000);
        expect(d.style(0)==21317 && d.part(0,0)==1,"Individual tuning");
        int sale=d.resale(0);
        act(g,0,"sell",0,start+29000);
        expect(!d.owns(0) && d.current()==1 && d.get("cash")==cash-9200+sale,"Sale");
        act(g,0,"buy",0,start+30000);
        expect(d.style(0)==7 && d.part(0,0)==0 && d.resale(0)==750,"Fresh car");
        for(int i=0;i<3;i++)act(g,0,"upgrade",1,start+31000);
        denied(g,"upgrade",1,start+32000);
        expect(new Game(file,new Random()).new Driver(0).part(0,1)==3,"Upgrades persist");
    }

    static void testCatalog(Path file) throws Exception {
        Files.writeString(file,"p0.cash=50000000\np0.owned0=1\np0.owned1=1\np0.look0=21313\np0.part0.2=2\np0.xp=15500\n");
        var g=new Game(file,new Roll());
        var d=g.new Driver(0);
        act(g,0,"race",0,NOW);
        int cash=d.get("cash");
        act(g,0,"tank",0,NOW+1000);
        expect(d.capacity()==16 && d.fuel(NOW+1000)==11 && d.get("cash")==cash-5000,"Tank cost and capacity");
        expect(d.fuel(NOW+Game.REFILL)==12,"Tank preserves timer");
        act(g,0,"tank",0,NOW+2000);
        act(g,0,"tank",0,NOW+3000);
        expect(d.capacity()==24 && d.fuel(NOW+DAY)==24,"Full tank");
        denied(g,"tank",0,NOW+4000);
        expect(d.style(0)==21317 && d.part(0,2)==2 && d.resale(1)==2250,"Existing garage");
        expect(d.rank()==13 && Game.CARS.length==126,"Catalog");
        var cars=Arrays.asList(Game.CARS);
        expect(cars.stream().allMatch(m -> !m.edition().isBlank()),"Every car has a livery");
        expect(cars.stream().map(Game.Model::edition).distinct().count()==cars.size(),"Unique editions");
        expect(cars.stream().map(Game.Model::name).distinct().count()==cars.size(),"Unique cars");
        expect(cars.stream().allMatch(m -> m.body()>=0 && m.body()<50 &&
            m.hoodScoop()==cars.get(m.body()).hoodScoop()),"Body and intake compatibility");
        expect(cars.get(0).edition().equals("satellite") && cars.get(50).edition().equals("post")
            && cars.get(99).edition().equals("gos"),"Saved car indices");
        for(int body=0;body<Game.BODY_COUNT;body++) {
            var colors=new HashSet<Integer>();
            colors.add(Game.FACTORY_PAINT[body]);
            int finishes=1;
            for(var model:cars) {
                if(model.body()!=body) continue;
                colors.add(model.paint());
                finishes++;
            }
            expect(colors.size()==finishes && colors.stream().allMatch(c -> c>=0 && c<10),
                "Distinct paint for factory and all liveries of body "+body);
        }
        denied(g,"style",30000007,NOW);
        denied(g,"style",999999997,NOW);
        denied(g,"style",5000007,NOW);
        denied(g,"style",10021317,NOW);
        d.set("look0",10021313);
        int balance=d.get("cash");
        act(g,0,"style",10021327,NOW);
        expect(d.style(0)==10021327 && d.get("cash")==balance-800,"Existing scoop retained on rim change");
        denied(g,"style",20021327,NOW);
        act(g,0,"style",21327,NOW);
        expect(d.style(0)==21327 && d.get("cash")==balance-800,"Free removal");
        denied(g,"style",10021327,NOW);
        for(int i=2;i<Game.BODY_COUNT;i++) {
            act(g,0,"buy",i,NOW);
            expect(d.current()==i && d.owns(i),"Buy model "+i);
        }
        for(int i=0;i<Game.BODY_COUNT;i++) {
            act(g,0,"select",i,NOW);
            int look=d.style(i)+10_000_000;
            if(!Game.CARS[i].hoodScoop()) denied(g,"style",look,NOW);
            else {
                int before=d.get("cash");
                act(g,0,"style",look,NOW);
                expect(d.style(i)==look && d.get("cash")==before-720,"Scoop on model "+i);
            }
        }
        for(int i=0;i<Game.CARS.length;i++) {
            int body=Game.CARS[i].body();
            act(g,0,"select",body,NOW);
            act(g,0,d.unlocked(i+1)?"equip-livery":"buy-livery",i+1,NOW);
            expect(d.unlocked(i+1) && d.livery(body)==i+1,"Compatible livery "+i);
            expect(d.style(body)%10==Game.CARS[i].paint(),"Installed paint "+i);
        }
        act(g,0,"select",10,NOW);
        act(g,0,"style",24222530,NOW);
        int rating=d.stats(d.current())[3];
        for(int j=0;j<Game.PARTS.length;j++) {
            int car=d.current();
            for(int step=0;step<3;step++)act(g,0,"upgrade",j,NOW);
            denied(g,"upgrade",j,NOW);
            int coins=d.get("cash"),resale=d.resale(car),gold=d.cost(car,j);
            d.set("gold",gold);
            act(g,0,"upgrade",j,NOW);
            expect(d.get("gold")==0 && d.get("cash")==coins && d.resale(car)==resale,"Gold only");
            denied(g,"upgrade",j,NOW);
            rating+=Game.PARTS[j].rating()*4;
        }
        var copy=new Game(file,new Random()).new Driver(0);
        expect(copy.stats(copy.current())[3]==rating && copy.style(copy.current())==24222530,"All upgrades saved");
    }

    static void testLiveries(Path file) throws Exception {
        Game g=new Game(file,new Roll());
        var d=g.new Driver(0);
        expect(d.livery(0)==0 && !d.unlocked(1) && !d.unlocked(101),"Factory ZAZ");
        denied(g,"buy",50,NOW);
        denied(g,"select",50,NOW);
        denied(g,"sell",50,NOW);
        denied(g,"buy-livery",0,NOW);
        denied(g,"buy-livery",2,NOW);
        denied(g,"equip-livery",1,NOW);
        denied(g,"buy-livery",127,NOW);
        denied(g,"equip-livery",-1,NOW);
        act(g,0,"upgrade",0,NOW);
        denied(g,"style",3,NOW);
        act(g,0,"style",117,NOW);
        int[] stats=d.stats(0);
        int value=d.resale(0);
        int version=d.get("version");
        int cash=d.get("cash");
        act(g,0,"buy-livery",1,NOW);
        expect(d.style(0)==110,"Sputnik paint with custom rims and vinyl");
        denied(g,"style",119,NOW);
        expect(d.livery(0)==1 && d.unlocked(1) && d.get("cash")==cash-450,"Sputnik purchase");
        try {
            g.action(0,version,"buy-livery",101,NOW);
            throw new AssertionError("Stale purchase");
        } catch (IllegalArgumentException ex) {
            expect(!d.unlocked(101) && d.get("cash")==cash-450,"Stale version charged");
        }
        denied(g,"buy-livery",1,NOW);
        act(g,0,"buy-livery",101,NOW);
        expect(d.livery(0)==101 && d.get("cash")==cash-1050,"Lemonade purchase");
        var rival=g.new Driver(1).rival(Game.BOTS.length);
        expect(rival.livery()==101 && rival.style()==119,"Other profile sees Lemonade paint");
        denied(g,"style",110,NOW);
        expect(!g.new Driver(1).unlocked(101),"Independent collections");
        act(g,0,"equip-livery",0,NOW);
        expect(d.livery(0)==0 && d.unlocked(1) && d.style(0)==117,"Factory finish");
        act(g,0,"equip-livery",1,NOW);
        expect(d.get("cash")==cash-1050 && d.resale(0)==value,"Free switching");
        expect(Arrays.equals(d.stats(0),stats) && d.style(0)==110,"Shared upgrades, rims and vinyl");
        var saved=new Game(file,new Roll()).new Driver(0);
        expect(saved.unlocked(101) && saved.livery(0)==1 && saved.style(0)==110 && saved.part(0,0)==1,"Collection survives reload");
        d.set("cash",1850);
        act(g,0,"buy",20,NOW);
        expect(d.livery(20)==0,"Purchased factory body");
        denied(g,"equip-livery",1,NOW);
        denied(g,"buy-livery",51,NOW);
        act(g,0,"sell",0,NOW);
        d.set("cash",1500);
        act(g,0,"buy",0,NOW);
        expect(d.livery(0)==0 && d.unlocked(101),"Rebuy body keeps collection");
        act(g,0,"equip-livery",101,NOW);
        expect(d.get("cash")==0,"Reapply after sale");
    }

    static void testEditionMigration(Path file) throws Exception {
        Files.writeString(file,"""
            p0.cash=321
            p0.current=100
            p0.owned0=1
            p0.paid0=1500
            p0.invest0=850
            p0.part0.0=1
            p0.owned100=1
            p0.paid100=1950
            p0.part100.1=2
            p0.invest100=1350
            p0.look100=14
            p0.owned50=1
            p0.paid50=2100
            """);
        var g=new Game(file,new Roll());
        var d=g.new Driver(0);
        expect(d.current()==0 && d.owns(0) && !d.owns(100),"Merged duplicate body");
        expect(d.livery(0)==101 && d.style(0)==19,"Active edition paint and saved rims");
        expect(d.part(0,0)==1 && d.part(0,1)==2 && d.resale(0)==2825,"Combined tuning and value");
        expect(d.owns(20) && d.unlocked(51) && d.livery(20)==51,"Edition without base body");
        act(g,0,"equip-livery",0,NOW);
        var saved=new Game(file,new Roll()).new Driver(0);
        expect(saved.get("cash")==321 && saved.resale(0)==2825 && saved.livery(0)==0,"Migration runs once");
    }

    static void testFailedWrite(Path dir) throws Exception {
        Path parent=dir.resolve("block");
        var g=new Game(parent.resolve("save"),new Roll());
        Files.createFile(parent);
        try {
            act(g,0,"race",0,NOW);
            throw new AssertionError("Write should have failed");
        } catch (IOException expected) {
            var d=g.new Driver(0);
            expect(d.get("runs")==0 && d.fuel(NOW)==12 && d.get("cash")==3000,"Rollback");
        }
    }

    public static void main(String[] args) throws Exception {
        Path dir=Files.createTempDirectory("garage-tests");
        try {
            testRace(dir.resolve("races"));
            testEconomy(dir.resolve("economy"));
            testCatalog(dir.resolve("catalog"));
            testLiveries(dir.resolve("liveries"));
            testEditionMigration(dir.resolve("migration"));
            testFailedWrite(dir);
            System.out.println("OK · "+checks+" checks");
        } finally {
            for(String file: List.of("races","economy","catalog","block","liveries","migration"))Files.deleteIfExists(dir.resolve(file));
            Files.deleteIfExists(dir);
        }
    }
}
