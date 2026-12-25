import java.util.random.RandomGenerator;

/** A challenge resolves once, irrespective of how long the client shows its animation. */
record Race(int rival, boolean won, int chance, int coins, int xp, int gold) {
    static int chance(int playerRating, int rivalRating) {
        double ratio = (double) rivalRating / playerRating;
        return (int) Math.round(5 + 90 / (1 + Math.pow(ratio, 4)));
    }

    static int prize(int level, int opponentLevel) {
        if (opponentLevel > level) return 750;
        return opponentLevel == level ? 500 : 300;
    }

    static Race resolve(RandomGenerator random, int rival, int chance, int prize, int xp, int level) {
        boolean won = random.nextInt(100) < chance;
        int gain = won ? 36 : 20;
        int gold = Game.level(xp + gain) > level ? 2 : 0;
        return new Race(rival, won, chance, won ? prize : 0, gain, gold);
    }

    String json() {
        return """
            {"rival":%d,"won":%b,"chance":%d,"coins":%d,"xp":%d,"gold":%d}
            """.formatted(rival, won, chance, coins, xp, gold);
    }
}
