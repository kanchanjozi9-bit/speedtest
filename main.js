const r = require("raylib");

const setup = function () {
    const screenHeight = 800;
    const screenWidth = 800;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screenWidth, screenHeight, "game");
    r.SetTargetFPS(40);

    const pieces = createPieces();

    return {
        pieces,
        isGameOver: false,
        screenHeight,
        screenWidth,
    };
};

const drawpieces = function (arr) {
    for (const rec of arr) {
        drawRec(rec);
    }
};

const updatePieces = function (world) {
    for (const rec of world.pieces) {
        hasReachedGround(rec, world);
        pop(rec);
    }
    return world.pieces;
};

const drawRec = function (rec) {
    r.DrawRectangleRec(rec, rec.color);
    r.DrawText(rec.text + "", rec.x + 20, rec.y + 20, 40, r.WHITE);
};

const hasReachedGround = function (rec, world) {
    rec.y += 5;
    if (rec.y + rec.height === world.screenHeight) world.isGameOver = true;
};

const pop = function (rec) {
    if (r.IsKeyPressed(rec.key)) {
        rec.y = -rec.height - 100;
        rec.x = r.GetRandomValue(10, 600);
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
    r.ClearBackground(r.LIGHTGRAY);

    drawpieces(world.pieces);
    if (world.isGameOver) {
        r.DrawText("GAME OVER", 200, 300, 60, r.DARKBROWN);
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
    r.CloseWindow();
};

main();

function createPieces() {
    return [
        {
            x: 10,
            y: 10,
            width: 50,
            height: 100,
            text: "A",
            key: r.KEY_A,
            gap: 150,
            color: r.DARKBLUE,
        },
        {
            x: 100,
            y: 10,
            width: 50,
            height: 100,
            text: "S",
            key: r.KEY_S,
            gap: 150,
            color: r.DARKBROWN,
        },
        {
            x: 190,
            y: 10,
            width: 50,
            height: 100,
            text: "D",
            key: r.KEY_D,
            gap: 150,
            color: r.DARKGREEN,
        },
        {
            x: 250,
            y: 10,
            width: 50,
            height: 100,
            text: "F",
            key: r.KEY_F,
            gap: 150,
            color: r.DARKPURPLE,
        },
    ];
}
