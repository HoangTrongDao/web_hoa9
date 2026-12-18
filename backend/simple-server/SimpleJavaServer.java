import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.Executors;

/**
 * KHTN StudyHub — SimpleJavaServer (JDK 11+ thuần, không cần Maven / thư viện ngoài).
 * Khởi chạy: java backend/simple-server/SimpleJavaServer.java [port]
 */
public class SimpleJavaServer {

    private static final int DEFAULT_PORT = 8080;
    private static final Object STATE_LOCK = new Object();

    private static Path projectRoot;
    private static Path frontendDir;
    private static Path stateFile;

    private static Map<String, Object> catalogData;
    private static Map<String, Map<String, Object>> mcqById = new HashMap<>();
    private static Map<String, Map<String, Object>> tfById = new HashMap<>();
    private static Map<String, Object> userState;

    public static void main(String[] args) throws IOException {
        int port = DEFAULT_PORT;
        if (args.length > 0) {
            try {
                port = Integer.parseInt(args[0].trim());
            } catch (NumberFormatException ignored) {
                System.out.println("Port khong hop le, dung mac dinh: " + DEFAULT_PORT);
            }
        }

        projectRoot = resolveProjectRoot();
        frontendDir = projectRoot.resolve("frontend").toAbsolutePath().normalize();
        Path dataPath = projectRoot.resolve("data").resolve("khtn-data.json");
        if (!Files.isRegularFile(dataPath)) {
            dataPath = projectRoot.resolve("backend").resolve("src").resolve("main")
                    .resolve("resources").resolve("data").resolve("khtn-data.json");
        }
        stateFile = projectRoot.resolve("data").resolve("user-state.json");

        if (!Files.isRegularFile(dataPath)) {
            System.err.println("Khong tim thay khtn-data.json tai: " + dataPath);
            System.exit(1);
        }
        if (!Files.isDirectory(frontendDir)) {
            System.err.println("Khong tim thay thu muc frontend tai: " + frontendDir);
            System.exit(1);
        }

        loadCatalog(dataPath);
        loadUserState();

        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", port), 0);
        server.createContext("/api/", SimpleJavaServer::handleApi);
        server.createContext("/", SimpleJavaServer::handleStatic);
        server.setExecutor(Executors.newFixedThreadPool(8));
        server.start();

        System.out.println("====================================================");
        System.out.println(" KHTN StudyHub — Java Backend da khoi dong!");
        System.out.println(" Truy cap: http://localhost:" + port);
        System.out.println(" API Base: http://localhost:" + port + "/api");
        System.out.println(" Nhan Ctrl+C de dung server.");
        System.out.println("====================================================");
    }

    private static Path resolveProjectRoot() {
        Path cwd = Path.of("").toAbsolutePath().normalize();
        Path[] candidates = {
            cwd,
            cwd.resolve("..").normalize(),
            cwd.resolve("..").resolve("..").normalize()
        };
        for (Path p : candidates) {
            if (Files.isRegularFile(p.resolve("frontend").resolve("index.html"))
                    && (Files.isRegularFile(p.resolve("data").resolve("khtn-data.json"))
                    || Files.isRegularFile(p.resolve("backend").resolve("src").resolve("main")
                    .resolve("resources").resolve("data").resolve("khtn-data.json")))) {
                return p;
            }
        }
        return cwd;
    }

    @SuppressWarnings("unchecked")
    private static void loadCatalog(Path dataPath) throws IOException {
        String raw = Files.readString(dataPath, StandardCharsets.UTF_8);
        catalogData = (Map<String, Object>) Json.parse(raw);
        mcqById.clear();
        tfById.clear();

        List<Object> lessons = asList(catalogData.get("lessons"));
        for (Object lo : lessons) {
            Map<String, Object> lesson = asMap(lo);
            for (Object qo : asList(lesson.get("mcqQuestions"))) {
                Map<String, Object> q = asMap(qo);
                Object id = q.get("id");
                if (id != null) {
                    mcqById.put(String.valueOf(id), q);
                }
            }
            for (Object to : asList(lesson.get("trueFalseQuestions"))) {
                Map<String, Object> g = asMap(to);
                Object id = g.get("id");
                if (id != null) {
                    tfById.put(String.valueOf(id), g);
                }
            }
        }
    }

    private static void loadUserState() {
        synchronized (STATE_LOCK) {
            if (Files.isRegularFile(stateFile)) {
                try {
                    String raw = Files.readString(stateFile, StandardCharsets.UTF_8);
                    Object parsed = Json.parse(raw);
                    if (parsed instanceof Map) {
                        userState = asMap(parsed);
                        ensureStateKeys();
                        return;
                    }
                } catch (Exception e) {
                    System.err.println("Khong doc duoc user-state.json, tao moi: " + e.getMessage());
                }
            }
            userState = new LinkedHashMap<>();
            ensureStateKeys();
        }
    }

    private static void ensureStateKeys() {
        if (!(userState.get("completedLessons") instanceof Map)) {
            userState.put("completedLessons", new LinkedHashMap<String, Object>());
        }
        if (!(userState.get("masteredFlashcards") instanceof Map)) {
            userState.put("masteredFlashcards", new LinkedHashMap<String, Object>());
        }
        if (!(userState.get("examHistory") instanceof List)) {
            userState.put("examHistory", new ArrayList<Object>());
        }
        if (!(userState.get("notes") instanceof List)) {
            userState.put("notes", new ArrayList<Object>());
        }
    }

    private static void saveUserState() throws IOException {
        synchronized (STATE_LOCK) {
            if (stateFile.getParent() != null) {
                Files.createDirectories(stateFile.getParent());
            }
            Files.writeString(stateFile, Json.stringify(userState), StandardCharsets.UTF_8);
        }
    }

    private static void handleApi(HttpExchange ex) throws IOException {
        addCorsHeaders(ex.getResponseHeaders());
        String method = ex.getRequestMethod().toUpperCase(Locale.ROOT);
        if ("OPTIONS".equals(method)) {
            ex.sendResponseHeaders(204, -1);
            ex.close();
            return;
        }

        String rawPath = ex.getRequestURI().getRawPath();
        String path = rawPath.length() > 4 ? rawPath.substring(4) : "/";
        if (path.endsWith("/") && path.length() > 1) {
            path = path.substring(0, path.length() - 1);
        }

        try {
            if ("GET".equals(method) && "/health".equals(path)) {
                Map<String, Object> info = new LinkedHashMap<>();
                info.put("status", "ok");
                info.put("engine", "SimpleJavaServer (JDK HttpServer)");
                info.put("javaVersion", System.getProperty("java.version"));
                info.put("timestamp", Instant.now().toString());
                sendJson(ex, 200, info);
                return;
            }
            if ("GET".equals(method) && "/meta".equals(path)) {
                sendJson(ex, 200, catalogData.get("meta"));
                return;
            }
            if ("GET".equals(method) && "/topics".equals(path)) {
                sendJson(ex, 200, catalogData.get("topics"));
                return;
            }
            if ("GET".equals(method) && "/lessons".equals(path)) {
                sendJson(ex, 200, catalogData.get("lessons"));
                return;
            }
            if ("GET".equals(method) && "/exams/presets".equals(path)) {
                sendJson(ex, 200, catalogData.get("examPresets"));
                return;
            }
            if ("GET".equals(method) && "/exams/history".equals(path)) {
                synchronized (STATE_LOCK) {
                    sendJson(ex, 200, userState.get("examHistory"));
                }
                return;
            }
            if ("POST".equals(method) && "/exams/generate".equals(path)) {
                Map<String, Object> body = readJsonObject(ex);
                sendJson(ex, 200, generateExam(body));
                return;
            }
            if ("POST".equals(method) && "/exams/submit".equals(path)) {
                Map<String, Object> body = readJsonObject(ex);
                Map<String, Object> result = gradeExam(body);
                synchronized (STATE_LOCK) {
                    List<Object> history = asList(userState.get("examHistory"));
                    history.add(0, result);
                    while (history.size() > 40) {
                        history.remove(history.size() - 1);
                    }
                    saveUserState();
                }
                sendJson(ex, 200, result);
                return;
            }
            if ("GET".equals(method) && "/progress".equals(path)) {
                Map<String, Object> resp = new LinkedHashMap<>();
                synchronized (STATE_LOCK) {
                    resp.put("completedLessons", userState.get("completedLessons"));
                    resp.put("masteredFlashcards", userState.get("masteredFlashcards"));
                }
                sendJson(ex, 200, resp);
                return;
            }
            if ("POST".equals(method) && "/progress".equals(path)) {
                Map<String, Object> body = readJsonObject(ex);
                Map<String, Object> resp = new LinkedHashMap<>();
                synchronized (STATE_LOCK) {
                    if (body.get("completedLessons") instanceof Map) {
                        userState.put("completedLessons", new LinkedHashMap<>(asMap(body.get("completedLessons"))));
                    }
                    if (body.get("masteredFlashcards") instanceof Map) {
                        userState.put("masteredFlashcards", new LinkedHashMap<>(asMap(body.get("masteredFlashcards"))));
                    }
                    saveUserState();
                    resp.put("completedLessons", userState.get("completedLessons"));
                    resp.put("masteredFlashcards", userState.get("masteredFlashcards"));
                }
                sendJson(ex, 200, resp);
                return;
            }
            if ("GET".equals(method) && "/notes".equals(path)) {
                synchronized (STATE_LOCK) {
                    sendJson(ex, 200, userState.get("notes"));
                }
                return;
            }
            if ("POST".equals(method) && "/notes".equals(path)) {
                Map<String, Object> note = readJsonObject(ex);
                if (note.get("id") == null || String.valueOf(note.get("id")).isBlank()) {
                    note.put("id", "n-" + System.currentTimeMillis());
                }
                if (note.get("createdAt") == null) {
                    note.put("createdAt", Instant.now().toString());
                }
                String noteId = String.valueOf(note.get("id"));
                synchronized (STATE_LOCK) {
                    List<Object> notes = asList(userState.get("notes"));
                    notes.removeIf(item -> noteId.equals(String.valueOf(asMap(item).get("id"))));
                    notes.add(0, note);
                    saveUserState();
                }
                sendJson(ex, 200, note);
                return;
            }
            if ("DELETE".equals(method) && path.startsWith("/notes/")) {
                String encodedId = path.substring("/notes/".length());
                String id = URLDecoder.decode(encodedId, StandardCharsets.UTF_8);
                boolean removed;
                synchronized (STATE_LOCK) {
                    List<Object> notes = asList(userState.get("notes"));
                    removed = notes.removeIf(item -> id.equals(String.valueOf(asMap(item).get("id"))));
                    if (removed) {
                        saveUserState();
                    }
                }
                Map<String, Object> resp = new LinkedHashMap<>();
                resp.put("deleted", removed);
                resp.put("id", id);
                sendJson(ex, 200, resp);
                return;
            }

            Map<String, Object> notFound = new LinkedHashMap<>();
            notFound.put("error", "API endpoint not found");
            notFound.put("path", rawPath);
            sendJson(ex, 404, notFound);
        } catch (IllegalArgumentException badReq) {
            Map<String, Object> err = new LinkedHashMap<>();
            err.put("error", badReq.getMessage());
            sendJson(ex, 400, err);
        } catch (Exception e) {
            e.printStackTrace();
            Map<String, Object> err = new LinkedHashMap<>();
            err.put("error", "Internal server error: " + e.getMessage());
            sendJson(ex, 500, err);
        }
    }

    private static Map<String, Object> generateExam(Map<String, Object> payload) {
        String title = asString(payload.get("title"), "Đề thi thử KHTN");
        String scopeType = asString(payload.get("scopeType"), "all");
        String scopeId = asString(payload.get("scopeId"), "all");
        String typeFilter = asString(payload.get("typeFilter"), "all");
        int mcqCount = asInt(payload.get("mcqCount"), 15);
        int tfCount = asInt(payload.get("tfCount"), 1);
        int durationMinutes = asInt(payload.get("durationMinutes"), 25);

        List<Map<String, Object>> filteredLessons = new ArrayList<>();
        for (Object lo : asList(catalogData.get("lessons"))) {
            Map<String, Object> l = asMap(lo);
            if ("all".equals(scopeType) || "all".equals(scopeId)) {
                filteredLessons.add(l);
            } else if ("topic".equals(scopeType) && scopeId.equals(asString(l.get("topicId"), ""))) {
                filteredLessons.add(l);
            } else if ("lesson".equals(scopeType) && scopeId.equals(asString(l.get("id"), ""))) {
                filteredLessons.add(l);
            }
        }

        List<Map<String, Object>> mcqPool = new ArrayList<>();
        List<Map<String, Object>> tfPool = new ArrayList<>();
        for (Map<String, Object> l : filteredLessons) {
            Object lessonId = l.get("id");
            Object lessonNumber = l.get("number");
            for (Object qo : asList(l.get("mcqQuestions"))) {
                Map<String, Object> q = new LinkedHashMap<>(asMap(qo));
                String qType = asString(q.get("type"), "");
                if (("theory".equals(typeFilter) || "practice".equals(typeFilter)) && !typeFilter.equals(qType)) {
                    continue;
                }
                q.put("lessonId", lessonId);
                q.put("lessonNumber", lessonNumber);
                mcqPool.add(q);
            }
            for (Object to : asList(l.get("trueFalseQuestions"))) {
                Map<String, Object> g = new LinkedHashMap<>(asMap(to));
                g.put("lessonId", lessonId);
                g.put("lessonNumber", lessonNumber);
                tfPool.add(g);
            }
        }

        Collections.shuffle(mcqPool);
        Collections.shuffle(tfPool);

        int mcTake = Math.max(0, Math.min(mcqCount, mcqPool.size()));
        int tfTake = Math.max(0, Math.min(tfCount, tfPool.size()));

        Map<String, Object> exam = new LinkedHashMap<>();
        exam.put("examId", "ex-" + System.currentTimeMillis());
        exam.put("title", title);
        exam.put("durationMinutes", durationMinutes);
        exam.put("createdAt", Instant.now().toString());
        exam.put("mcqQuestions", new ArrayList<>(mcqPool.subList(0, mcTake)));
        exam.put("trueFalseQuestions", new ArrayList<>(tfPool.subList(0, tfTake)));
        return exam;
    }

    private static Map<String, Object> gradeExam(Map<String, Object> submission) {
        Map<String, Object> exam = asMap(submission.get("exam"));
        Map<String, Object> mcqAnswers = asMap(submission.get("mcqAnswers"));
        Map<String, Object> tfAnswers = asMap(submission.get("tfAnswers"));
        int elapsedSeconds = asInt(submission.get("elapsedSeconds"), 0);

        List<Object> mcqs = asList(exam.get("mcqQuestions"));
        List<Object> tfs = asList(exam.get("trueFalseQuestions"));

        int mcqCorrect = 0;
        for (Object qo : mcqs) {
            Map<String, Object> q = asMap(qo);
            String qId = asString(q.get("id"), "");
            Map<String, Object> auth = mcqById.getOrDefault(qId, q);
            Object expected = auth.get("correctIndex");
            Object chosen = mcqAnswers.get(qId);
            if (expected instanceof Number && chosen instanceof Number
                    && ((Number) expected).intValue() == ((Number) chosen).intValue()) {
                mcqCorrect++;
            }
        }

        double[] table = {0.0, 0.1, 0.25, 0.5, 1.0};
        double tfPoints = 0.0;
        double tfMax = 0.0;
        for (Object to : tfs) {
            Map<String, Object> g = asMap(to);
            String gId = asString(g.get("id"), "");
            Map<String, Object> authG = tfById.getOrDefault(gId, g);
            List<Object> statements = asList(authG.get("statements"));
            int matched = 0;
            for (int i = 0; i < statements.size(); i++) {
                Map<String, Object> st = asMap(statements.get(i));
                Object expected = st.get("correct");
                Object chosen = tfAnswers.get(gId + "_" + i);
                if (expected instanceof Boolean && chosen instanceof Boolean && expected.equals(chosen)) {
                    matched++;
                }
            }
            tfPoints += (matched >= 0 && matched < table.length) ? table[matched] : ((double) matched / 4.0);
            tfMax += 1.0;
        }

        double score10 = 0.0;
        if (!mcqs.isEmpty() && !tfs.isEmpty()) {
            score10 = ((double) mcqCorrect / mcqs.size()) * 7.0 + (tfPoints / tfMax) * 3.0;
        } else if (!mcqs.isEmpty()) {
            score10 = ((double) mcqCorrect / mcqs.size()) * 10.0;
        } else if (!tfs.isEmpty()) {
            score10 = (tfPoints / tfMax) * 10.0;
        }
        score10 = Math.round(score10 * 100.0) / 100.0;
        tfPoints = Math.round(tfPoints * 100.0) / 100.0;

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", "res-" + System.currentTimeMillis());
        result.put("examTitle", asString(exam.get("title"), "Đề thi thử KHTN"));
        result.put("submittedAt", Instant.now().toString());
        result.put("elapsedSeconds", elapsedSeconds);
        result.put("mcqCorrect", mcqCorrect);
        result.put("mcqTotal", mcqs.size());
        result.put("tfScore", tfPoints);
        result.put("tfMax", tfMax);
        result.put("score10", score10);
        return result;
    }

    private static void handleStatic(HttpExchange ex) throws IOException {
        String method = ex.getRequestMethod().toUpperCase(Locale.ROOT);
        if (!"GET".equals(method) && !"HEAD".equals(method)) {
            sendText(ex, 405, "Method Not Allowed", "text/plain; charset=UTF-8");
            return;
        }

        String rawPath = URLDecoder.decode(ex.getRequestURI().getRawPath(), StandardCharsets.UTF_8);
        if (rawPath.equals("/") || rawPath.isEmpty()) {
            rawPath = "/index.html";
        }
        Path target = frontendDir.resolve(rawPath.substring(1)).normalize();
        if (!target.startsWith(frontendDir)) {
            sendText(ex, 403, "Forbidden", "text/plain; charset=UTF-8");
            return;
        }
        if (Files.isDirectory(target)) {
            target = target.resolve("index.html");
        }
        if (!Files.isRegularFile(target)) {
            sendText(ex, 404, "Not Found: " + rawPath, "text/plain; charset=UTF-8");
            return;
        }

        String contentType = getMimeType(target.getFileName().toString());
        byte[] bytes = Files.readAllBytes(target);
        ex.getResponseHeaders().set("Content-Type", contentType);
        ex.getResponseHeaders().set("Cache-Control", "no-cache");
        if ("HEAD".equals(method)) {
            ex.sendResponseHeaders(200, -1);
            ex.close();
            return;
        }
        ex.sendResponseHeaders(200, bytes.length);
        try (OutputStream os = ex.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static String getMimeType(String name) {
        String lower = name.toLowerCase(Locale.ROOT);
        if (lower.endsWith(".html") || lower.endsWith(".htm")) return "text/html; charset=UTF-8";
        if (lower.endsWith(".css")) return "text/css; charset=UTF-8";
        if (lower.endsWith(".js")) return "application/javascript; charset=UTF-8";
        if (lower.endsWith(".json")) return "application/json; charset=UTF-8";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".ico")) return "image/x-icon";
        if (lower.endsWith(".woff2")) return "font/woff2";
        if (lower.endsWith(".woff")) return "font/woff";
        return "application/octet-stream";
    }

    private static void addCorsHeaders(Headers h) {
        h.set("Access-Control-Allow-Origin", "*");
        h.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
        h.set("Access-Control-Allow-Headers", "Content-Type");
    }

    private static Map<String, Object> readJsonObject(HttpExchange ex) throws IOException {
        try (InputStream is = ex.getRequestBody()) {
            String body = new String(is.readAllBytes(), StandardCharsets.UTF_8);
            if (body.isBlank()) {
                return new LinkedHashMap<>();
            }
            Object parsed = Json.parse(body);
            if (!(parsed instanceof Map)) {
                throw new IllegalArgumentException("Expected JSON object body");
            }
            return asMap(parsed);
        }
    }

    private static void sendJson(HttpExchange ex, int status, Object data) throws IOException {
        byte[] bytes = Json.stringify(data).getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
        ex.sendResponseHeaders(status, bytes.length);
        try (OutputStream os = ex.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static void sendText(HttpExchange ex, int status, String text, String contentType) throws IOException {
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set("Content-Type", contentType);
        ex.sendResponseHeaders(status, bytes.length);
        try (OutputStream os = ex.getResponseBody()) {
            os.write(bytes);
        }
    }

    @SuppressWarnings("unchecked")
    private static Map<String, Object> asMap(Object obj) {
        return obj instanceof Map ? (Map<String, Object>) obj : new LinkedHashMap<>();
    }

    @SuppressWarnings("unchecked")
    private static List<Object> asList(Object obj) {
        return obj instanceof List ? (List<Object>) obj : new ArrayList<>();
    }

    private static String asString(Object obj, String fallback) {
        return obj == null ? fallback : String.valueOf(obj);
    }

    private static int asInt(Object obj, int fallback) {
        if (obj instanceof Number) return ((Number) obj).intValue();
        if (obj instanceof String) {
            try { return Integer.parseInt(((String) obj).trim()); } catch (NumberFormatException ignored) {}
        }
        return fallback;
    }

    /**
     * Minimal pure-Java RFC 8259 JSON parser & serializer (UTF-8 safe).
     */
    static final class Json {
        private final String s;
        private int i;

        private Json(String s) {
            this.s = s;
        }

        static Object parse(String text) {
            Json p = new Json(text);
            p.skipWs();
            Object v = p.readValue();
            p.skipWs();
            if (p.i != p.s.length()) {
                throw new IllegalArgumentException("Unexpected trailing JSON char at " + p.i);
            }
            return v;
        }

        private void skipWs() {
            while (i < s.length()) {
                char c = s.charAt(i);
                if (c == ' ' || c == '\t' || c == '\r' || c == '\n') i++;
                else break;
            }
        }

        private Object readValue() {
            skipWs();
            if (i >= s.length()) throw new IllegalArgumentException("Unexpected end of JSON");
            char c = s.charAt(i);
            switch (c) {
                case '{': return readObject();
                case '[': return readArray();
                case '"': return readString();
                case 't': expect("true"); return Boolean.TRUE;
                case 'f': expect("false"); return Boolean.FALSE;
                case 'n': expect("null"); return null;
                default:
                    if (c == '-' || (c >= '0' && c <= '9')) return readNumber();
                    throw new IllegalArgumentException("Unexpected JSON char '" + c + "' at " + i);
            }
        }

        private void expect(String lit) {
            if (!s.startsWith(lit, i)) {
                throw new IllegalArgumentException("Expected " + lit + " at " + i);
            }
            i += lit.length();
        }

        private Map<String, Object> readObject() {
            Map<String, Object> map = new LinkedHashMap<>();
            i++; // '{'
            skipWs();
            if (i < s.length() && s.charAt(i) == '}') {
                i++;
                return map;
            }
            while (true) {
                skipWs();
                if (i >= s.length() || s.charAt(i) != '"') {
                    throw new IllegalArgumentException("Expected object key string at " + i);
                }
                String key = readString();
                skipWs();
                if (i >= s.length() || s.charAt(i) != ':') {
                    throw new IllegalArgumentException("Expected ':' at " + i);
                }
                i++;
                Object val = readValue();
                map.put(key, val);
                skipWs();
                if (i >= s.length()) throw new IllegalArgumentException("Unterminated JSON object");
                char c = s.charAt(i++);
                if (c == '}') break;
                if (c != ',') throw new IllegalArgumentException("Expected ',' or '}' at " + (i - 1));
            }
            return map;
        }

        private List<Object> readArray() {
            List<Object> list = new ArrayList<>();
            i++; // '['
            skipWs();
            if (i < s.length() && s.charAt(i) == ']') {
                i++;
                return list;
            }
            while (true) {
                list.add(readValue());
                skipWs();
                if (i >= s.length()) throw new IllegalArgumentException("Unterminated JSON array");
                char c = s.charAt(i++);
                if (c == ']') break;
                if (c != ',') throw new IllegalArgumentException("Expected ',' or ']' at " + (i - 1));
            }
            return list;
        }

        private String readString() {
            i++; // '"'
            StringBuilder sb = new StringBuilder();
            while (i < s.length()) {
                char c = s.charAt(i++);
                if (c == '"') return sb.toString();
                if (c == '\\') {
                    if (i >= s.length()) throw new IllegalArgumentException("Unterminated escape");
                    char e = s.charAt(i++);
                    switch (e) {
                        case '"': sb.append('"'); break;
                        case '\\': sb.append('\\'); break;
                        case '/': sb.append('/'); break;
                        case 'b': sb.append('\b'); break;
                        case 'f': sb.append('\f'); break;
                        case 'n': sb.append('\n'); break;
                        case 'r': sb.append('\r'); break;
                        case 't': sb.append('\t'); break;
                        case 'u':
                            if (i + 4 > s.length()) throw new IllegalArgumentException("Bad unicode escape");
                            int code = Integer.parseInt(s.substring(i, i + 4), 16);
                            sb.append((char) code);
                            i += 4;
                            break;
                        default:
                            throw new IllegalArgumentException("Invalid escape \\" + e);
                    }
                } else {
                    sb.append(c);
                }
            }
            throw new IllegalArgumentException("Unterminated JSON string");
        }

        private Number readNumber() {
            int start = i;
            if (s.charAt(i) == '-') i++;
            while (i < s.length() && Character.isDigit(s.charAt(i))) i++;
            boolean isFloat = false;
            if (i < s.length() && s.charAt(i) == '.') {
                isFloat = true;
                i++;
                while (i < s.length() && Character.isDigit(s.charAt(i))) i++;
            }
            if (i < s.length() && (s.charAt(i) == 'e' || s.charAt(i) == 'E')) {
                isFloat = true;
                i++;
                if (i < s.length() && (s.charAt(i) == '+' || s.charAt(i) == '-')) i++;
                while (i < s.length() && Character.isDigit(s.charAt(i))) i++;
            }
            String num = s.substring(start, i);
            if (!isFloat) {
                try {
                    return Long.parseLong(num);
                } catch (NumberFormatException ignored) {
                    return Double.parseDouble(num);
                }
            }
            return Double.parseDouble(num);
        }

        static String stringify(Object obj) {
            StringBuilder sb = new StringBuilder();
            write(sb, obj);
            return sb.toString();
        }

        private static void write(StringBuilder sb, Object obj) {
            if (obj == null) {
                sb.append("null");
            } else if (obj instanceof Boolean) {
                sb.append(((Boolean) obj) ? "true" : "false");
            } else if (obj instanceof Number) {
                if (obj instanceof Double) {
                    double d = (Double) obj;
                    if (Double.isNaN(d) || Double.isInfinite(d)) sb.append("null");
                    else sb.append(d);
                } else {
                    sb.append(obj.toString());
                }
            } else if (obj instanceof String) {
                writeString(sb, (String) obj);
            } else if (obj instanceof Map) {
                sb.append('{');
                boolean first = true;
                for (Map.Entry<?, ?> entry : ((Map<?, ?>) obj).entrySet()) {
                    if (!first) sb.append(',');
                    first = false;
                    writeString(sb, String.valueOf(entry.getKey()));
                    sb.append(':');
                    write(sb, entry.getValue());
                }
                sb.append('}');
            } else if (obj instanceof List) {
                sb.append('[');
                boolean first = true;
                for (Object item : (List<?>) obj) {
                    if (!first) sb.append(',');
                    first = false;
                    write(sb, item);
                }
                sb.append(']');
            } else {
                writeString(sb, String.valueOf(obj));
            }
        }

        private static void writeString(StringBuilder sb, String str) {
            sb.append('"');
            for (int idx = 0; idx < str.length(); idx++) {
                char c = str.charAt(idx);
                switch (c) {
                    case '"': sb.append("\\\""); break;
                    case '\\': sb.append("\\\\"); break;
                    case '\b': sb.append("\\b"); break;
                    case '\f': sb.append("\\f"); break;
                    case '\n': sb.append("\\n"); break;
                    case '\r': sb.append("\\r"); break;
                    case '\t': sb.append("\\t"); break;
                    default:
                        if (c < 0x20) {
                            sb.append(String.format(Locale.ROOT, "\\u%04x", (int) c));
                        } else {
                            sb.append(c);
                        }
                }
            }
            sb.append('"');
        }
    }
}
