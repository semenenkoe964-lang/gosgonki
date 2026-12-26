import java.io.*;
import java.nio.file.*;
import java.time.*;
import java.util.*;
import java.util.random.RandomGenerator;

/** All profiles share a single local store. Challenges read the opponent's current garage. */
final class Game {
    record Model(String name, int level, int price, int power, int speed, int grip, int rating, int paint, boolean hoodScoop,
                 int body, String edition) {
        String baseName() {
            return CARS[body].name.split(" • ", 2)[0];
        }
        String series() {
            int divider = name.indexOf(" • ");
            return divider < 0 ? name : name.substring(divider + 3);
        }
        int seriesPrice() {
            return Math.min(12000, ((price * 3 + 499) / 500) * 50);
        }
    }

    // IDs 0..49 are the purchasable bodies. All catalog entries also describe a livery.
    // Factory palette indices by body ID. Model.paint holds the livery colour.
    static final int[] FACTORY_PAINT = {
        7, 5, 8, 7, 5, 7, 1, 5, 2, 1,
        1, 7, 5, 2, 5, 2, 8, 2, 8, 3,
        5, 7, 4, 0, 5, 7, 5, 7, 5, 7,
        7, 8, 1, 7, 1, 4, 5, 8, 5, 1,
        8, 5, 5, 1, 5, 1, 5, 5, 8, 1,
    };
    static final int BODY_COUNT = FACTORY_PAINT.length;

    // Stable car indices are also save keys. Presentation order is by price.
    static final Model[] CARS = {
        new Model("ЗАЗ-965 • Спутник", 1, 1500, 27, 90, 38, 100, 0, false, 0, "satellite"),
        new Model("Volkswagen Golf GTI • Спринт", 3, 9200, 112, 190, 62, 205, 2, true, 1, "sprint"),
        new Model("Bugatti Veyron • Затмение", 13, 350000, 1001, 407, 96, 720, 5, false, 2, "eclipse"),
        new Model("ВАЗ-2106 • Пламя", 1, 3200, 75, 152, 43, 125, 3, true, 3, "flame"),
        new Model("ВАЗ-2109 • Бит", 1, 4400, 78, 158, 47, 139, 2, true, 4, "stereo"),
        new Model("Нива 2121 • Егерь", 2, 5600, 80, 140, 63, 151, 4, true, 5, "ranger"),
        new Model("ГАЗ-24 Волга • Нева", 2, 7100, 95, 155, 51, 174, 7, true, 6, "neva"),
        new Model("Honda Civic • Синтез", 3, 11500, 130, 195, 64, 226, 3, true, 7, "synth"),
        new Model("Mazda MX-5 • Бриз", 4, 14900, 140, 205, 69, 245, 4, true, 8, "breeze"),
        new Model("BMW M3 E30 • Трасса", 4, 18800, 215, 241, 67, 270, 7, true, 9, "circuit"),
        new Model("Subaru Impreza WRX • Лавина", 5, 24500, 265, 244, 78, 302, 7, true, 10, "avalanche"),
        new Model("Lancer Evo IX • Разряд", 5, 31000, 280, 250, 80, 325, 2, true, 11, "charge"),
        new Model("Nissan Skyline GT-R • Горизонт", 6, 39000, 300, 265, 81, 360, 6, true, 12, "horizon"),
        new Model("Toyota Supra • Закат", 6, 47000, 330, 275, 78, 384, 3, true, 13, "sunset"),
        new Model("Ford Mustang GT • Детройт", 7, 59000, 420, 270, 75, 412, 2, true, 14, "detroit"),
        new Model("Shelby Cobra 427 • Кобра", 8, 74000, 425, 266, 76, 438, 0, true, 15, "cobra"),
        new Model("Porsche 911 Turbo • Штутгарт", 9, 98500, 480, 310, 87, 487, 5, false, 16, "stuttgart"),
        new Model("Corvette Z06 • Молния", 10, 124000, 505, 320, 86, 532, 3, true, 17, "lightning"),
        new Model("Ferrari F40 • Монца", 11, 171000, 478, 324, 88, 568, 2, false, 18, "monza"),
        new Model("Lamborghini Gallardo • Атом", 12, 235000, 560, 325, 92, 623, 4, false, 19, "atom"),
        new Model("Ока 1111 • Пицца", 1, 1850, 33, 130, 40, 104, 7, true, 20, "pizza"),
        new Model("ВАЗ-2101 • Маяк", 1, 2400, 64, 142, 42, 116, 4, true, 21, "lighthouse"),
        new Model("ВАЗ-2102 • Дача", 1, 2900, 64, 137, 45, 119, 0, true, 22, "dacha"),
        new Model("ВАЗ-2105 • Учебная", 1, 3700, 72, 150, 45, 131, 7, true, 23, "school"),
        new Model("ВАЗ-2108 • Восьмой бит", 1, 4050, 75, 157, 47, 136, 2, true, 24, "eightbit"),
        new Model("ВАЗ-2110 • Энергия", 2, 5900, 89, 173, 49, 156, 5, true, 25, "energy"),
        new Model("ВАЗ-2114 • Ритм", 2, 6650, 90, 170, 54, 166, 1, true, 26, "rhythm"),
        new Model("Lada Priora • Каспий", 3, 8600, 106, 183, 58, 196, 0, true, 27, "caspian"),
        new Model("Lada Kalina • Лайм", 2, 7800, 98, 175, 56, 184, 4, true, 28, "lime"),
        new Model("Lada Vesta • Вектор", 3, 10900, 122, 188, 63, 219, 9, true, 29, "vector"),
        new Model("Москвич-412 • Радио", 1, 3450, 75, 145, 44, 127, 0, true, 30, "radio"),
        new Model("ГАЗ-21 Волга • Авиатор", 2, 6300, 75, 135, 51, 160, 4, true, 31, "aerowing"),
        new Model("ГАЗ-13 Чайка • Москва", 5, 27200, 195, 160, 58, 314, 2, true, 32, "moscow"),
        new Model("ЗИЛ-41047 • Премьер", 7, 58500, 315, 190, 69, 409, 5, true, 33, "premier"),
        new Model("УАЗ-469 • Перевал", 2, 5300, 75, 120, 68, 148, 5, true, 34, "ridge"),
        new Model("УАЗ Буханка • Турист", 2, 5100, 82, 110, 56, 142, 3, false, 35, "tourist"),
        new Model("ГАЗель 2705 • Пожарная", 3, 9600, 107, 135, 52, 208, 2, false, 36, "fire"),
        new Model("УАЗ Патриот • Экспедиция", 4, 15500, 150, 150, 79, 250, 1, true, 37, "expedition"),
        new Model("Aurus Senat • Сенат", 11, 181000, 598, 250, 94, 582, 1, true, 38, "senate"),
        new Model("Mercedes S600 W140 • Ночной рейс", 7, 54800, 394, 250, 76, 404, 6, true, 39, "nightshift"),
        new Model("Mercedes E500 W124 • Блиц", 6, 41500, 326, 250, 74, 370, 5, true, 40, "blitz"),
        new Model("BMW M5 E34 • Берлин", 6, 37500, 315, 250, 72, 353, 1, true, 41, "berlin"),
        new Model("BMW 750i E38 • Магистраль", 6, 45600, 326, 250, 75, 378, 8, true, 42, "motorway"),
        new Model("Audi Sport quattro • Альпы", 5, 29400, 306, 248, 81, 321, 7, true, 43, "alps"),
        new Model("Ford Focus II • Курьер", 4, 13400, 145, 203, 64, 238, 0, true, 44, "courier"),
        new Model("Toyota Mark II • Мираж", 5, 25800, 280, 230, 71, 308, 6, true, 45, "mirage"),
        new Model("Toyota AE86 • Серпантин", 3, 12000, 130, 196, 63, 230, 7, true, 46, "switchback"),
        new Model("Mazda RX-7 • Ротор", 5, 30700, 280, 250, 76, 324, 9, true, 47, "rotor"),
        new Model("Dodge Charger R/T • Факел", 7, 50600, 375, 230, 71, 396, 2, true, 48, "torch"),
        new Model("Hummer H1 • Карьер", 6, 34300, 300, 150, 91, 339, 4, true, 49, "quarry"),
        new Model("Ока • Почта", 1, 2100, 39, 134, 44, 109, 0, true, 20, "post"),
        new Model("Копейка • Такси", 1, 2700, 68, 145, 44, 118, 9, true, 21, "taxi"),
        new Model("ВАЗ-2102 • Пирожки", 1, 3000, 70, 146, 46, 122, 7, true, 22, "bakery"),
        new Model("Москвич • ДОСААФ", 1, 3850, 82, 154, 49, 134, 2, true, 30, "dosaaf"),
        new Model("Шестёрка • ГАИ", 1, 4250, 84, 158, 48, 137, 9, true, 3, "gai"),
        new Model("Девятка • Кассета", 2, 4800, 88, 168, 51, 143, 6, true, 4, "cassette"),
        new Model("Буханка • 03", 2, 5650, 97, 120, 57, 153, 7, false, 35, "medic"),
        new Model("УАЗ • Лесничий", 2, 6100, 91, 130, 70, 158, 4, true, 34, "forest"),
        new Model("Пятёрка • Ралли", 2, 6550, 99, 170, 56, 165, 2, true, 23, "rally"),
        new Model("Нива • Геология", 2, 6900, 96, 151, 71, 171, 3, true, 5, "geology"),
        new Model("Волга • 24-й парк", 2, 7450, 103, 162, 56, 179, 9, true, 6, "cab"),
        new Model("ГАЗ-21 • Свадьба", 2, 7950, 92, 156, 58, 187, 7, true, 31, "wedding"),
        new Model("Буханка • Квас", 3, 8100, 110, 138, 60, 192, 9, false, 35, "kvass"),
        new Model("ГАЗель • Маршрут 66", 3, 9000, 120, 145, 58, 202, 9, false, 36, "route"),
        new Model("ВАЗ-2114 • ДПС", 3, 9800, 114, 185, 60, 210, 7, true, 26, "dps"),
        new Model("Десятка • Инкассация", 3, 10200, 118, 178, 63, 215, 4, true, 25, "bank"),
        new Model("Восьмёрка • Турбо", 3, 11700, 145, 201, 64, 228, 0, true, 24, "turbo"),
        new Model("Калина • Ягода", 3, 12300, 145, 199, 65, 232, 2, true, 28, "berry"),
        new Model("ГАЗель • Госуслуги", 4, 13100, 152, 161, 66, 236, 0, false, 36, "service"),
        new Model("Приора • Юг", 4, 14200, 165, 211, 69, 241, 8, true, 27, "south"),
        new Model("Чёрная Волга", 4, 16000, 195, 198, 61, 254, 8, true, 6, "black"),
        new Model("УАЗ • Поисковый", 4, 16700, 149, 159, 84, 258, 3, true, 34, "search"),
        new Model("ГАЗель • Телестудия", 4, 17600, 170, 166, 70, 264, 7, false, 36, "tv"),
        new Model("Веста • Спорт", 4, 19300, 185, 218, 74, 273, 5, true, 29, "sport"),
        new Model("Focus • Патруль", 4, 21200, 202, 229, 72, 284, 7, true, 44, "patrol"),
        new Model("Патриот • МЧС", 5, 23500, 208, 188, 85, 298, 7, true, 37, "rescue"),
        new Model("AE86 • Горный перевал", 5, 25100, 210, 224, 80, 304, 8, true, 46, "pass"),
        new Model("Буханка • Полярная", 5, 26800, 215, 172, 90, 312, 2, false, 35, "polar"),
        new Model("Волга • Звёздная", 5, 28500, 242, 215, 73, 318, 0, true, 31, "star"),
        new Model("Чайка • Парад", 5, 32100, 238, 191, 68, 330, 8, true, 32, "parade"),
        new Model("Impreza • Снег", 6, 35900, 325, 258, 86, 345, 0, true, 10, "snow"),
        new Model("BMW • Перехват", 6, 39600, 345, 259, 78, 363, 8, true, 41, "intercept"),
        new Model("quattro • Группа Б", 6, 44800, 410, 253, 88, 376, 2, true, 43, "groupB"),
        new Model("Mark II • Сакура", 6, 48300, 385, 268, 80, 389, 7, true, 45, "sakura"),
        new Model("E500 • Дипломат", 7, 52900, 370, 267, 80, 399, 1, true, 40, "diplomat"),
        new Model("Патриот • Трофи", 7, 57200, 345, 210, 94, 407, 4, true, 37, "trophy"),
        new Model("ЗИЛ • Спецсвязь", 7, 62500, 365, 222, 75, 423, 1, true, 33, "signal"),
        new Model("RX-7 • Феникс", 8, 70800, 420, 293, 81, 433, 2, true, 47, "phoenix"),
        new Model("BMW • Охрана", 8, 78500, 435, 280, 84, 449, 1, true, 42, "guard"),
        new Model("H1 • Арктика", 8, 87000, 450, 203, 96, 465, 7, true, 49, "arctic"),
        new Model("S600 • Кортеж", 9, 96500, 506, 280, 86, 481, 8, true, 39, "convoy"),
        new Model("GT-R • Байкал", 9, 107000, 560, 310, 90, 505, 0, true, 12, "baikal"),
        new Model("Charger • Ураган", 9, 116000, 620, 310, 83, 517, 3, true, 48, "storm"),
        new Model("Supra • Токио", 10, 131000, 640, 330, 88, 539, 6, true, 13, "tokyo"),
        new Model("Mustang • Шериф", 10, 152000, 685, 339, 89, 555, 8, true, 14, "sheriff"),
        new Model("Чайка • Космос", 11, 176000, 720, 338, 90, 576, 5, true, 32, "space"),
        new Model("Corvette • Лидер", 11, 199000, 745, 354, 92, 594, 9, true, 17, "pace"),
        new Model("ЗИЛ • Генсек", 12, 246000, 800, 328, 91, 632, 8, true, 33, "general"),
        new Model("Aurus • Президент", 12, 289000, 875, 344, 96, 671, 8, true, 38, "president"),
        new Model("Aurus • Госгонки", 13, 395000, 1100, 399, 98, 741, 7, true, 38, "gos"),
        new Model("ЗАЗ-965 • Лимонад", 1, 1950, 35, 108, 42, 106, 9, false, 0, "soda"),
        new Model("Ока • Пиксель", 1, 2550, 55, 142, 44, 117, 6, true, 20, "pixel"),
        new Model("Нива • Лыжник", 2, 5800, 92, 139, 66, 155, 0, true, 5, "ski"),
        new Model("ВАЗ-2102 • Доставка", 2, 7050, 101, 153, 53, 173, 3, true, 22, "delivery"),
        new Model("Буханка • Сёрф", 3, 8950, 118, 140, 65, 201, 0, false, 35, "surf"),
        new Model("ВАЗ-2108 • Дискотека", 3, 10600, 123, 188, 63, 217, 6, true, 24, "disco"),
        new Model("ГАЗель • Дороги", 4, 15400, 156, 165, 74, 248, 3, false, 36, "road"),
        new Model("Волга • Речной порт", 4, 18400, 192, 192, 69, 268, 5, true, 6, "port"),
        new Model("Патриот • Эльбрус", 5, 23900, 225, 169, 89, 300, 5, true, 37, "elbrus"),
        new Model("MX-5 • Ривьера", 5, 29800, 243, 234, 76, 323, 3, true, 8, "riviera"),
        new Model("Civic • Аркада", 6, 36600, 312, 248, 83, 349, 6, true, 7, "arcade"),
        new Model("Веста • Марафон", 6, 43200, 357, 256, 84, 374, 2, true, 29, "marathon"),
        new Model("Evo IX • Тайфун", 7, 51500, 393, 282, 88, 398, 1, true, 11, "typhoon"),
        new Model("Волга • Побережье", 7, 60800, 410, 257, 79, 417, 3, true, 31, "coast"),
        new Model("M3 E30 • Нюрбург", 8, 70000, 432, 271, 86, 431, 2, true, 9, "ring"),
        new Model("H1 • Пожарный", 8, 82200, 465, 216, 95, 456, 2, true, 49, "brigade"),
        new Model("RX-7 • Комета", 9, 94200, 538, 290, 87, 476, 0, true, 47, "comet"),
        new Model("Cobra • Форсаж", 9, 111000, 615, 313, 83, 512, 8, true, 15, "nitro"),
        new Model("GT-R • Мегаполис", 10, 137000, 656, 335, 91, 544, 1, true, 12, "metro"),
        new Model("911 Turbo • Глетчер", 10, 159000, 696, 342, 92, 561, 0, false, 16, "glacier"),
        new Model("F40 • Стрела", 11, 187000, 738, 361, 91, 586, 9, false, 18, "arrow"),
        new Model("Mustang • Прерия", 11, 209000, 802, 351, 89, 605, 3, true, 14, "prairie"),
        new Model("Gallardo • Вольт", 12, 251000, 842, 371, 94, 641, 9, false, 19, "volt"),
        new Model("Senat • Столица", 12, 305000, 910, 356, 97, 686, 2, true, 38, "capital"),
        new Model("Veyron • Стратосфера", 13, 368000, 1050, 412, 97, 729, 0, false, 2, "strato"),
        new Model("Corvette • Сверхновая", 13, 415000, 1160, 418, 97, 754, 6, true, 17, "nova"),
    };
    record Part(String name, int cost, int level, int hp, int speed, int grip, int rating) {}
    static final Part[] PARTS = {
        new Part("Двигатель", 850, 1, 9, 6, 0, 13),
        new Part("Шины", 450, 1, 0, 0, 5, 8),
        new Part("Сцепление", 550, 1, 0, 3, 3, 9),
        new Part("Впуск", 620, 1, 4, 3, 0, 9),
        new Part("Зажигание", 700, 2, 5, 2, 0, 10),
        new Part("Подвеска", 750, 2, 0, 2, 4, 11),
        new Part("Радиатор", 800, 2, 4, 5, 0, 12),
        new Part("Наддув", 1250, 3, 12, 8, 0, 17),
        new Part("Свечи", 390, 1, 3, 1, 0, 6),
        new Part("ЭБУ", 1050, 3, 7, 4, 1, 14)
    };
    static final int[] XP = {0, 100, 265, 530, 900, 1450, 2200, 3300, 4800, 6700, 9100, 12000, 15500};
    static final int COINS_PER_GOLD = 2000, MAX_TIER = 4;
    // The units digit is fixed by the livery. Charge for the remaining digits from rims up.
    static final int[][] STYLE_COSTS = {
        {0,550,800,1100}, {0,480,750,950,1250,1500},
        {0,650,1100}, {0,400,650}, {0,400,700}, {0,950,950,950,950}, {0,720,1050}
    };
    static final int BASE_FUEL = 12, TANK_STEP = 4, TANK_MAX = 3, REFILL = 90_000, DAILY_CAP = 3;
    static final String[] DRIVERS = {"Гонщик", "Марина", "Максим"};
    record Rival(String name, int model, int level, int rating, int style, int power, int livery) {
        Rival(String name, int model, int level, int rating, int style) {
            this(name,CARS[model].body,level,rating,withPaint(style,CARS[model].paint),CARS[model].power,model+1);
        }
    }
    static final Rival[] BOTS = {
        new Rival("Рыжий",0,1,86,3), new Rival("Волна",50,1,103,0),
        new Rival("Механик",53,2,128,2), new Rival("Филин",4,2,145,231),
        new Rival("Искра",57,2,163,4), new Rival("Борода",6,3,188,1214),
        new Rival("Алиса",64,3,207,7), new Rival("Спутник",7,3,230,1230),
        new Rival("Ветер",70,4,260,8), new Rival("Ракета",73,4,290,5),
        new Rival("Маяк",10,5,321,2115), new Rival("Форсаж",79,5,358,8),
        new Rival("Север",83,6,399,7), new Rival("Полночь",13,7,450,22200411),
        new Rival("Комета",87,8,508,2), new Rival("Орбита",16,9,585,1222023),
        new Rival("Гром",96,11,694,9), new Rival("Легенда",2,13,930,4222324)
    };
    final Properties db = new Properties();
    final Path file;
    final RandomGenerator random;

    Game(Path file, RandomGenerator random) throws IOException {
        this.file = file;
        this.random = random;
        if (Files.exists(file)) try (var in = Files.newInputStream(file)) { db.load(in); }
        for (int i=0; i<DRIVERS.length; i++) {
            Driver d = new Driver(i);
            if (!db.containsKey(d.prefix+"cash")) {
                d.set("cash", 3000);
                d.set("gold", 2);
                d.set("owned0", 1);
                d.set("paid0", CARS[0].price);
            } else if (d.get("bodyGarage")==0) {
                d.mergeEditions();
            }
            d.set("bodyGarage",1);
        }
    }

    private void persist() throws IOException {
        Path dir = file.toAbsolutePath().getParent();
        Files.createDirectories(dir);
        Path tmp = Files.createTempFile(dir,"career-", ".tmp");
        try {
            try (var out = Files.newOutputStream(tmp)) { db.store(out, "Gosgonki - Garage"); }
            Files.move(tmp, file, StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);
        } finally { Files.deleteIfExists(tmp); }
    }

    static int withPaint(int style, int paint) {
        return style - style%10 + paint;
    }

    static int level(int xp) {
        int n = 1;
        while (n < XP.length && xp >= XP[n]) n++;
        return n;
    }

    static void require(boolean valid, String message) {
        if (!valid) throw new IllegalArgumentException(message);
    }

    static void check(int n, int limit) { require(n >= 0 && n < limit, "Нет такого варианта"); }

    static long day(long now) {
        return Instant.ofEpochMilli(now).atZone(ZoneId.systemDefault()).toLocalDate().toEpochDay();
    }

    final class Driver {
        final String prefix;
        final int id;

        Driver(int id) {
            check(id, DRIVERS.length);
            this.id = id;
            prefix = "p" + id + ".";
        }
        long timestamp(String key) { return Long.parseLong(db.getProperty(prefix+key, "0")); }
        int get(String key) { return Math.toIntExact(timestamp(key)); }
        void set(String key, long val) { db.setProperty(prefix+key, Long.toString(val)); }
        void add(String key, int delta) { set(key, get(key)+delta); }
        int current() { return get("current"); }
        int rank() { return level(get("xp")); }
        boolean owns(int car) { return get("owned"+car) == 1; }
        int style(int car) {
            int finish=livery(car);
            int paint=finish==0 ? FACTORY_PAINT[CARS[car].body] : CARS[finish-1].paint;
            int tuning=Math.max(0,get("look"+car)-1);
            return withPaint(tuning,paint);
        }
        int part(int car, int i) { return get("part"+car+"."+i); }
        boolean goldTier(int car, int i) { return part(car,i)==MAX_TIER-1; }
        int cost(int car, int i) {
            if (part(car,i)>=MAX_TIER) return 0;
            if (goldTier(car,i)) return 1+(PARTS[i].cost/650)+(CARS[car].level-1)/5;
            return PARTS[i].cost * (part(car,i)+1) * (4+CARS[car].level-1)/4;
        }
        int capacity() { return BASE_FUEL + TANK_STEP*get("tank"); }
        int tankPrice() { return get("tank")>=TANK_MAX ? 0 : 5000*(1<<get("tank")); }
        void expandTank(long now) {
            require(tankPrice()>0,"Бак уже увеличен до предела");
            pay(tankPrice());
            // The new capacity starts empty and doesn't reset partial refill progress.
            set("full", Math.max(now,timestamp("full"))+(long)TANK_STEP*REFILL);
            add("tank",1);
        }
        int fuel(long now) {
            long untilFull = Math.max(0, timestamp("full")-now);
            return Math.max(0, capacity() - (int)((untilFull+REFILL-1)/REFILL));
        }
        int remaining(int rival, long now) {
            return DAILY_CAP - (timestamp("day"+rival)==day(now) ? get("tries"+rival) : 0);
        }
        void pay(int coins) {
            require(get("cash")>=coins,"Не хватает монет");
            add("cash",-coins);
        }
        int[] stats(int car) {
            Model model = CARS[car];
            int hp=model.power, speed=model.speed, grip=model.grip, rating=model.rating;
            for (int i=0; i<PARTS.length; i++) {
                Part p=PARTS[i];
                int n=part(car,i);
                hp+=p.hp*n*(1+model.level/3);
                speed+=p.speed*n/(1+model.level/5);
                grip+=p.grip*n;
                rating+=p.rating*n;
            }
            return new int[]{hp,speed,grip,rating};
        }
        int purchaseValue(int car) {
            int paid=get("paid"+car);
            // Cars acquired in the first release retain their original purchase value.
            if (paid==0) paid=switch(car){case 0 -> 1000; case 1 -> 4500; case 2 -> 14600; default -> CARS[car].price;};
            return paid;
        }
        int resale(int car) {
            return (purchaseValue(car)+get("invest"+car))/2;
        }
        void spendGold(int count) {
            require(count>0 && count<=get("gold"),"Проверь количество золота");
            add("gold",-count);
        }
        void exchange(int count) {
            require(count>0 && count<=(Integer.MAX_VALUE-get("cash"))/COINS_PER_GOLD,"Неверная сумма обмена");
            spendGold(count);
            add("cash",count*COINS_PER_GOLD);
        }
        // A livery ID is its original catalog index plus one. Zero means factory finish.
        int livery(int body) { return get("livery"+body); }
        boolean unlocked(int id) { return id==0 || get("unlocked"+id)==1; }

        void setLivery(int id, boolean purchase) {
            int body=current();
            check(id,CARS.length+1);
            require(owns(body),"Сначала купи автомобиль");
            require(id==0 || CARS[id-1].body==body,"Оформление для другого кузова");
            if (purchase) {
                require(!unlocked(id),"Оформление уже куплено");
                pay(CARS[id-1].seriesPrice());
                set("unlocked"+id,1);
            } else {
                require(unlocked(id),"Сначала купи оформление");
            }
            set("livery"+body,id);
        }

        // Combine former standalone editions once. Preserve the active appearance,
        // best tier of each part and the total amount invested in the garage.
        void mergeEditions() {
            int selected=current();
            for (int i=1;i<BODY_COUNT;i++) {
                if (owns(i)) {
                    set("unlocked"+(i+1),1);
                    set("livery"+i,i+1);
                }
            }
            for (int i=BODY_COUNT;i<CARS.length;i++) {
                if (!owns(i)) continue;
                int body=CARS[i].body;
                boolean existing=owns(body);
                set("unlocked"+(i+1),1);
                if (!existing || selected==i) {
                    set("livery"+body,i+1);
                    set("look"+body,style(i)+1);
                }
                set("paid"+body,(existing ? purchaseValue(body) : 0)+purchaseValue(i));
                set("invest"+body,(existing ? get("invest"+body) : 0)+get("invest"+i));
                for (int part=0;part<PARTS.length;part++) {
                    set("part"+body+"."+part,Math.max(part(body,part),part(i,part)));
                }
                set("owned"+body,1);
                set("owned"+i,0);
            }
            set("current",CARS[selected].body);
        }

        void buy(int car) {
            check(car,BODY_COUNT);
            require(!owns(car),"Эта машина уже в гараже");
            require(rank()>=CARS[car].level,"Сначала повысь уровень");
            pay(CARS[car].price);
            set("owned"+car,1);
            set("paid"+car,CARS[car].price);
            set("current",car);
        }
        void sell(int car) {
            check(car,BODY_COUNT);
            require(owns(car),"Машины нет в гараже");
            int other = -1;
            for(int i=0;i<BODY_COUNT;i++) if(i!=car && owns(i)) other=i;
            require(other!=-1,"В гараже должна остаться хотя бы одна машина");
            add("cash", resale(car));
            set("owned"+car,0);
            set("invest"+car,0);
            set("look"+car,0);
            set("livery"+car,0);
            for (int i=0; i<PARTS.length; i++) set("part"+car+"."+i,0);
            if(current()==car) set("current",other);
        }
        int required(int car, int i) { return PARTS[i].level + part(car,i); }
        void upgrade(int i) {
            int car=current();
            check(i,PARTS.length);
            require(part(car,i)<MAX_TIER,"Уже установлен лучший комплект");
            require(rank()>=required(car,i),"Сначала повысь уровень");
            int price=cost(car,i);
            if (goldTier(car,i)) spendGold(price);
            else {
                pay(price);
                add("invest"+car,price);
            }
            add("part"+car+"."+i,1);
        }
        void customize(int code) {
            require(code>=0,"Неверный комплект");
            int car=current(), price=0, old=style(car);
            // An older garage can keep its existing scoop or remove it for free.
            int scoop=code/10_000_000;
            require(CARS[car].hoodScoop || scoop==0 || scoop==old/10_000_000,
                    "Воздухозаборник на капот для этой модели недоступен");
            require(code%10==old%10,"Цвет кузова задаёт оформление");
            int selectedStyle=code;
            code/=10;
            old/=10;
            for(int[] prices:STYLE_COSTS) {
                int choice=code%10;
                check(choice,prices.length);
                if (old%10!=choice) price+=prices[choice];
                old/=10;
                code/=10;
            }
            require(code==0,"Неверный комплект");
            pay(price);
            add("invest"+car,price);
            set("look"+car,selectedStyle+1);
        }
        void bonus(long now) {
            require(timestamp("bonus")!=day(now),"Сегодняшний подарок уже получен");
            set("bonus",day(now));
            add("gifts",1);
            add("cash",400);
            if(get("gifts")%5==0) add("gold",3);
        }
        Rival rival(int n) {
            check(n,BOTS.length+DRIVERS.length);
            if(n<BOTS.length) return BOTS[n];
            Driver d=new Driver(n-BOTS.length);
            require(d.id!=id,"Выбери другого гонщика");
            int car=d.current();
            int[] stats=d.stats(car);
            return new Rival(DRIVERS[d.id],car,d.rank(),stats[3],d.style(car),stats[0],d.livery(car));
        }
        Race challenge(int n,long now) {
            Rival other=rival(n);
            require(timestamp("next")<=now,"Заезд ещё не завершён");
            require(fuel(now)>0,"Бак пуст. Дождись восстановления или заправься");
            int left=remaining(n,now);
            require(left>0,"На сегодня все заезды с этим соперником уже сыграны");
            int chance=Race.chance(stats(current())[3],other.rating);
            Race r=Race.resolve(random,n,chance,Race.prize(rank(),other.level),get("xp"),rank());
            set("day"+n,day(now));
            set("tries"+n,DAILY_CAP-left+1);
            set("next",now+1800);
            set("full", Math.max(now,timestamp("full"))+REFILL);
            add("cash",r.coins());
            add("xp",r.xp());
            add("gold",r.gold());
            add("runs",1);
            if(r.won()) add("wins",1);
            for(int i=6;i>0;i--) set("log"+i,get("log"+(i-1)));
            set("log0",(n+1)*1000+r.coins());
            return r;
        }

        String state(long now,Race race) {
            var cars=new StringJoiner(",");
            for(int i=0;i<BODY_COUNT;i++) {
                Model m=CARS[i];
                int selected=livery(i);
                cars.add("""
                    {"name":"%s","level":%d,"price":%d,"owned":%b,"style":%d,"hoodScoop":%b,"body":%d,"factoryPaint":%d,"livery":%d,"stats":%s,"resale":%d}
                    """.formatted(m.baseName(),m.level,m.price,owns(i),style(i),m.hoodScoop,m.body,FACTORY_PAINT[i],selected,Arrays.toString(stats(i)),resale(i)));
            }
            var liveries=new StringJoiner(",");
            for(int i=0;i<CARS.length;i++) {
                Model m=CARS[i];
                liveries.add("""
                    {"id":%d,"body":%d,"key":"%s","name":"%s","paint":%d,"price":%d,"owned":%b}
                    """.formatted(i+1,m.body,m.edition,m.series(),m.paint,m.seriesPrice(),unlocked(i+1)));
            }
            int car=current(), rating=stats(car)[3];
            var parts=new StringJoiner(",");
            for(int i=0;i<PARTS.length;i++) {
                Part p=PARTS[i];
                parts.add("""
                    {"name":"%s","tier":%d,"cost":%d,"required":%d,"gain":%d,"gold":%b}
                    """.formatted(p.name,part(car,i),cost(car,i),required(car,i),p.rating,goldTier(car,i)));
            }
            var rivals=new StringJoiner(",");
            for(int i=0;i<BOTS.length+DRIVERS.length;i++) {
                if(i==BOTS.length+id) continue;
                Rival r=rival(i);
                rivals.add("""
                    {"id":%d,"name":"%s","level":%d,"local":%b,"model":%d,"style":%d,"livery":%d,
                     "rating":%d,"power":%d,"chance":%d,"prize":%d,"left":%d}
                    """.formatted(i,r.name,r.level,i>=BOTS.length,r.model,r.style,r.livery,r.rating,r.power,
                                   Race.chance(rating,r.rating),Race.prize(rank(),r.level),remaining(i,now)));
            }
            var log=new StringJoiner(",");
            for(int i=0;i<7 && get("log"+i)>0;i++) {
                int n=get("log"+i);
                log.add("{\"id\":"+(n/1000-1)+",\"coins\":"+(n%1000)+"}");
            }
            long wait=Math.max(0,timestamp("full")-now);
            return """
                {"rate":%d,"maxTier":%d,"version":%d,"profile":%d,"profiles":["%s"],"cash":%d,"gold":%d,"xp":%d,"levels":%s,
                 "level":%d,"runs":%d,"wins":%d,"fuel":%d,"capacity":%d,"tankPrice":%d,"tankStep":%d,"refill":%d,"wait":%d,
                 "bonus":%b,"gifts":%d,"current":%d,"cars":[%s],"liveries":[%s],"parts":[%s],"styles":%s,
                 "rivals":[%s],"log":[%s],"race":%s}
                """.formatted(COINS_PER_GOLD,MAX_TIER,get("version"),id,String.join("\",\"",DRIVERS),get("cash"),get("gold"),get("xp"),
                  Arrays.toString(XP),rank(),get("runs"),get("wins"),fuel(now),capacity(),tankPrice(),TANK_STEP,REFILL,wait,
                  timestamp("bonus")!=day(now),get("gifts"),car,cars,liveries,parts,Arrays.deepToString(STYLE_COSTS),
                  rivals,log,race==null?"null":race.json());
        }
    }

    synchronized String action(int profile,int version,String cmd,int arg,long now) throws IOException {
        Driver d=new Driver(profile);
        if("state".equals(cmd)) return d.state(now,null);
        require(d.get("version")==version,"Данные изменились. Проверь гараж и повтори действие");
        Properties before=(Properties)db.clone();
        Race race=null;
        try {
            switch(cmd) {
                case "buy" -> d.buy(arg);
                case "sell" -> d.sell(arg);
                case "select" -> {
                    check(arg,BODY_COUNT);
                    require(d.owns(arg),"Сначала купи автомобиль");
                    d.set("current",arg);
                }
                case "buy-livery" -> d.setLivery(arg,true);
                case "equip-livery" -> d.setLivery(arg,false);
                case "style" -> d.customize(arg);
                case "upgrade" -> d.upgrade(arg);
                case "bonus" -> d.bonus(now);
                case "tank" -> d.expandTank(now);
                case "exchange" -> d.exchange(arg);
                case "refuel" -> {
                    require(d.fuel(now)<d.capacity(),"Бак уже полон");
                    d.spendGold(1);
                    d.set("full",now);
                }
                case "race" -> race=d.challenge(arg,now);
                default -> throw new IllegalArgumentException("Неизвестная команда");
            }
            d.add("version",1);
            persist();
        } catch (IOException | RuntimeException e) {
            db.clear();
            db.putAll(before);
            throw e;
        }
        return d.state(now,race);
    }
}
