const r = require("raylib");

const setup = function () {
    const screenHeight = 800;
    const screenWidth = 800;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screenWidth, screenHeight, "game");
    r.SetTargetFPS(40);

    const pieces = createPieces();
    const keys = keysName();
    const pallet = {
        1: r.DARKBLUE,
        2: r.DARKBROWN,
        3: r.DARKGREEN,
        4: r.DARKPURPLE,
    };
    //create an object containing key and r.key_name

    return {
        pieces,
        keys,
        pallet,
        isGameOver: false,
        screenHeight,
        screenWidth,
    };
};
// will create next piece
// const createPiece = function (x, y, width, height) {
//     return { x, y, width, height };
// };

const drawpieces = function (arr) {
    for (const rec of arr) {
        drawRec(rec);
    }
};

const selectKey = function (rec, keys) {
    const num = Math.floor(r.GetRandomValue(0, 16));
    rec.text = keys[num].text;
    rec.key = keys[num].key;
};

const updatePieces = function (world) {
    for (const rec of world.pieces) {
        updateYpos(rec, world);

        pop(rec, world.keys);
    }
    return world.pieces;
};

const drawRec = function (rec) {
    r.DrawRectangleRec(rec, rec.color); //chose from pallet
    r.DrawText(rec.text + "", rec.x + 10, rec.y + 10, 60, r.WHITE);
};

const updateYpos = function (rec, world) {
    rec.y += 5;
    if (rec.y + rec.height === world.screenHeight) world.isGameOver = true;
};

const pop = function (rec, keys) {
    if (r.IsKeyPressed(rec.key)) {
        //create new peice from here.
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
    if (world.isGameOver) {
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
            x: 100,
            y: 10,
            width: 70,
            height: 100,
            text: "S",
            key: r.KEY_S,
            color: r.BROWN,
        },
        {
            x: 190,
            y: 10,
            width: 70,
            height: 100,
            text: "D",
            key: r.KEY_D,
            color: r.GOLD,
        },
        {
            x: 250,
            y: 10,
            width: 70,
            height: 100,
            text: "F",
            key: r.KEY_F,
            color: r.PINK,
        },
    ];
}
