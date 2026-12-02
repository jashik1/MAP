import { $KeyMapping } from "@package/net/minecraft/client";
import { $InputConstants$Key } from "@package/com/mojang/blaze3d/platform";

declare module "@package/dev/ftb/mods/ftblibrary/ui/input" {
    export class $Key {
        escOrInventory(): boolean;
        backspace(): boolean;
        paste(): boolean;
        selectAll(): boolean;
        enter(): boolean;
        matches(keyMapping: $KeyMapping): boolean;
        copy(): boolean;
        is(k: number): boolean;
        esc(): boolean;
        cut(): boolean;
        getInputMapping(): $InputConstants$Key;
        deselectAll(): boolean;
        keyCode: number;
        modifiers: $KeyModifiers;
        scanCode: number;
        constructor(keyCode: number, scanCode: number, modifiers: number);
        get inputMapping(): $InputConstants$Key;
    }
    export class $KeyModifiers {
        start(): boolean;
        shift(): boolean;
        control(): boolean;
        alt(): boolean;
        onlyControl(): boolean;
        capsLock(): boolean;
        numLock(): boolean;
        static NONE: $KeyModifiers;
        modifiers: number;
        constructor(m: number);
    }
    export class $MouseButton {
        isRight(): boolean;
        static get(i: number): $MouseButton;
        getId(): number;
        isMiddle(): boolean;
        isLeft(): boolean;
        static LEFT: $MouseButton;
        static NEXT: $MouseButton;
        static RIGHT: $MouseButton;
        static BACK: $MouseButton;
        id: number;
        static MIDDLE: $MouseButton;
        get right(): boolean;
        get middle(): boolean;
        get left(): boolean;
    }
}
