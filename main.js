const r = require("raylib");

const setup = function () {
    const screenHeight = 800;
    const screenWidth = 800;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screenWidth, screenHeight, "game");
    r.SetTargetFPS(40);

    const rec = {
        x: 10,
        y: 10,
        width: 90,
        height: 200,
        text: "A",
        gap: 150,
    };

    return {
        rec,
        isGameOver: false,
        screenHeight,
        screenWidth,
    };
};

function drawRec(world) {
    const { rec } = world;
    // for (let i = 0; i < 5; i++) {
    //     rec.x = 150 * i + 10;
    r.DrawRectangleRec(rec, r.DARKBLUE);
    r.DrawText(rec.text + "", rec.x + 20, rec.y + 20, 40, r.BLACK);
    // }
}

function updateY(rec, world) {
    rec.y += 5;
    if (rec.y + rec.height === world.screenHeight) world.isGameOver = true;
}

function collision(rec) {
    const key = r.GetCharPressed(r.KEY_A);

    if (key) {
        rec.y = -rec.height;
    }
    return rec;
}

const update = function (world) {
    if (!world.isGameOver) {
        updateY(world.rec, world);
        world.rec = collision(world.rec);
    }
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.LIGHTGRAY);

    drawRec(world);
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
