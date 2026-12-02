const r = require("raylib");

const setup = function () {
    const screenHeight = 800;
    const screenWidth = 800;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screenWidth, screenHeight, "game");
    r.SetTargetFPS(40);
    r.InitAudioDevice();

    const pieces = createPieces();
    const keys = keysName();
    const pallet = {
        1: r.DARKBLUE,
        2: r.DARKBROWN,
        3: r.DARKGREEN,
        4: r.DARKPURPLE,
    };

    const popSound = r.LoadSound("jump.wav");
    const gameOverSound = r.LoadSound("gameOver.wav");

    return {
        pieces,
        keys,
        pallet,
        isGameOver: false,
        screenHeight,
        screenWidth,
        score: 0,
        popSound,
        gameOverSound,
    };
};

const drawpieces = function (arr) {
    arr.map(drawRec);
};

const selectKey = function (rec, keys) {
    const num = Math.floor(r.GetRandomValue(0, 25));
    rec.text = keys[num].text;
    rec.key = keys[num].key;
};

const updatePieces = function (world) {
    for (const rec of world.pieces) {
        updateYpos(rec, world);

        pop(rec, world.keys, world);
    }
    return world.pieces;
};

const drawRec = function (rec) {
    r.DrawRectangleRec(rec, rec.color);
    r.DrawText(rec.text + "", rec.x + 10, rec.y + 10, 60, r.WHITE);
};

const updateYpos = function (rec, world) {
    rec.y += 5;
    if (rec.y + rec.height === world.screenHeight) world.isGameOver = true;
};

const pop = function (rec, keys, world) {
    if (r.IsKeyPressed(rec.key)) {
        r.PlaySound(world.popSound);
        world.score += 10;
        rec.y = -rec.height - 100;
        rec.x = r.GetRandomValue(10, 600);
        selectKey(rec, keys);
    }
    return rec;
};

const update = function (world) {
    if (!world.isGameOver) {
        world.pieces = updatePieces(world);
    }
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    drawpieces(world.pieces);
    r.DrawText("SCORE :" + world.score + "", 10, 10, 60, r.RAYWHITE);

    if (world.isGameOver) {
        r.PlaySound(world.gameOverSound);
        r.DrawRectangle(150, 290, 500, 100, r.SKYBLUE);
        r.DrawText("GAME OVER", 200, 300, 60, r.RAYWHITE);
    }

    r.EndDrawing();
};

const loop = function (world) {
    while (!r.WindowShouldClose()) {
        update(world);
        draw(world);
    }
};
const main = function () {
    const world = setup();
    loop(world);
    r.UnloadSound(world.popSound);
    r.UnloadSound(world.gameOverSound);
    r.CloseAudioDevice();
    r.CloseWindow();
};

main();

function keysName() {
    return [
        { text: "A", key: r.KEY_A },
        { text: "B", key: r.KEY_B },
        { text: "C", key: r.KEY_C },
        { text: "D", key: r.KEY_D },
        { text: "E", key: r.KEY_E },
        { text: "F", key: r.KEY_F },
        { text: "G", key: r.KEY_G },
        { text: "H", key: r.KEY_H },
        { text: "I", key: r.KEY_I },
        { text: "J", key: r.KEY_J },
        { text: "K", key: r.KEY_K },
        { text: "L", key: r.KEY_L },
        { text: "M", key: r.KEY_M },
        { text: "N", key: r.KEY_N },
        { text: "O", key: r.KEY_O },
        { text: "P", key: r.KEY_P },
        { text: "Q", key: r.KEY_Q },
        { text: "R", key: r.KEY_R },
        { text: "S", key: r.KEY_S },
        { text: "T", key: r.KEY_T },
        { text: "U", key: r.KEY_U },
        { text: "V", key: r.KEY_V },
        { text: "W", key: r.KEY_W },
        { text: "X", key: r.KEY_X },
        { text: "Y", key: r.KEY_Y },
        { text: "Z", key: r.KEY_Z },
    ];
}

function createPieces() {
    return [
        {
            x: 10,
            y: 10,
            width: 70,
            height: 100,
            text: "A",
            key: r.KEY_A,
            color: r.BLUE,
        },
        {
            x: 300,
            y: 10,
            width: 70,
            height: 100,
            text: "S",
            key: r.KEY_S,
            color: r.BROWN,
        },
        {
            x: 490,
            y: 10,
            width: 70,
            height: 100,
            text: "D",
            key: r.KEY_D,
            color: r.GOLD,
        },
        {
            x: 650,
            y: 10,
            width: 70,
            height: 100,
            text: "F",
            key: r.KEY_F,
            color: r.PINK,
        },
    ];
}
