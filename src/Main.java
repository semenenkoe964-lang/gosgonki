import com.sun.net.httpserver.*;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.Map;
import java.util.Random;

public class Main {
    private static final Map<String,String> TYPES=Map.of("html","text/html","css","text/css",
        "js","text/javascript","woff2","font/woff2","txt","text/plain","svg","image/svg+xml","wav","audio/wav");
    private static void reply(HttpExchange e, int code, String type, byte[] data) throws IOException {
        e.getResponseHeaders().set("Content-Type",type+(type.startsWith("font/") || type.startsWith("audio/")?"":"; charset=utf-8"));
        e.getResponseHeaders().set("Cache-Control","no-store");
        e.getResponseHeaders().set("X-Content-Type-Options","nosniff");
        e.sendResponseHeaders(code,data.length);
        e.getResponseBody().write(data);
    }
    private static void text(HttpExchange e,int code,String message) throws IOException {
        reply(e,code,code==200?"application/json":"text/plain",message.getBytes(StandardCharsets.UTF_8));
    }
    public static void main(String[] args) throws IOException {
        int port=args.length==0?8081:Integer.parseInt(args[0]);
        var game=new Game(Path.of(System.getProperty("game.save","data/garage.properties")),new Random());
        var server=HttpServer.create(new InetSocketAddress("127.0.0.1",port),0);
        server.createContext("/", e -> {
            try {
                String path=e.getRequestURI().getPath();
                if (path.startsWith("/api/")) {
                    if (!"POST".equals(e.getRequestMethod()) || !"1".equals(e.getRequestHeaders().getFirst("X-Game"))) {
                        text(e,403,"Недопустимый запрос"); return;
                    }
                    String[] parts=path.substring(5).split("/",-1);
                    if(parts.length>2) { text(e,400,"Неверный адрес"); return; }
                    int profile=Integer.parseInt(e.getRequestHeaders().getFirst("X-Profile"));
                    int version=Integer.parseInt(e.getRequestHeaders().getFirst("X-Version"));
                    int n=parts.length==2?Integer.parseInt(parts[1]):-1;
                    text(e,200,game.action(profile,version,parts[0],n,System.currentTimeMillis()));
                    return;
                }
                if (path.equals("/")) path="/index.html";
                String type=TYPES.get(path.substring(path.lastIndexOf('.')+1));
                if(type==null || !path.matches("/(fonts/)?[a-zA-Z0-9_-]+[.][a-z0-9]+")) {
                    text(e,404,"Нет файла"); return;
                }
                try(var in=Main.class.getResourceAsStream("/web"+path)) {
                    if(in==null) text(e,404,"Нет файла");
                    else reply(e,200,type,in.readAllBytes());
                }
            } catch (IllegalArgumentException ex) { text(e,400,ex.getMessage()); }
            catch (IOException ex) { ex.printStackTrace(); text(e,500,"Ошибка чтения или записи"); }
            finally { e.close(); }
        });
        server.start();
        System.out.println("Госгонки · http://127.0.0.1:"+port+"/");
    }
}
