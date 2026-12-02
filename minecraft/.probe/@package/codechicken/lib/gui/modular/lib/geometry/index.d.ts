import { $Consumer_, $Supplier_, $Supplier } from "@package/java/util/function";
import { $Rect2i } from "@package/net/minecraft/client/renderer";
import { $ModularGui } from "@package/codechicken/lib/gui/modular";
import { $Constraints$LayoutPos_ } from "@package/codechicken/lib/gui/modular/lib";
import { $Minecraft } from "@package/net/minecraft/client";
import { $Enum, $Record } from "@package/java/lang";
import { $List } from "@package/java/util";
import { $Font } from "@package/net/minecraft/client/gui";
import { $GuiElement } from "@package/codechicken/lib/gui/modular/elements";

declare module "@package/codechicken/lib/gui/modular/lib/geometry" {
    export class $Align extends $Enum<$Align> {
        static values(): $Align[];
        static valueOf(arg0: string): $Align;
        static CENTER: $Align;
        static MIN: $Align;
        static LEFT: $Align;
        static TOP: $Align;
        static MAX: $Align;
        static RIGHT: $Align;
        static BOTTOM: $Align;
    }
    /**
     * Values that may be interpreted as {@link $Align}.
     */
    export type $Align_ = "min" | "center" | "max";
    export class $ConstraintImpl$Between extends $ConstraintImpl<$ConstraintImpl$Between> {
        clamp(): $ConstraintImpl$Between;
        getStart(): number;
        getPos(): number;
        getEnd(): number;
        constructor(arg0: $GeoRef, arg1: $GeoRef, arg2: number);
        get start(): number;
        get pos(): number;
        get end(): number;
    }
    export class $GeoRef implements $Supplier<number> {
        get(): number;
        parameter: $GeoParam;
        geometry: $GuiParent<never>;
        constructor(arg0: $GuiParent<never>, arg1: $GeoParam_);
    }
    export class $ConstraintImpl$RelativeDynamic extends $ConstraintImpl<$ConstraintImpl$RelativeDynamic> {
        getOffset(): number;
        constructor(arg0: $GeoRef, arg1: $Supplier_<number>);
        get offset(): number;
    }
    export class $ConstraintImpl$MidPoint extends $ConstraintImpl<$ConstraintImpl$MidPoint> {
        getOffset(): number;
        getStart(): number;
        getEnd(): number;
        constructor(arg0: $GeoRef, arg1: $GeoRef, arg2: number);
        get offset(): number;
        get start(): number;
        get end(): number;
    }
    export class $ConstraintImpl$BetweenDynamic extends $ConstraintImpl<$ConstraintImpl$BetweenDynamic> {
        clamp(): $ConstraintImpl$BetweenDynamic;
        getStart(): number;
        getPos(): number;
        getEnd(): number;
        constructor(arg0: $GeoRef, arg1: $GeoRef, arg2: $Supplier_<number>);
        get start(): number;
        get pos(): number;
        get end(): number;
    }
    export class $ConstraintImpl$BetweenOffset extends $ConstraintImpl$Between {
        constructor(arg0: $GeoRef, arg1: $GeoRef, arg2: number, arg3: number);
    }
    export class $Borders {
        static create(arg0: number): $Borders;
        static create(arg0: number, arg1: number): $Borders;
        static create(arg0: number, arg1: number, arg2: number, arg3: number): $Borders;
        top(arg0: number): $Borders;
        top(): number;
        left(arg0: number): $Borders;
        left(): number;
        right(arg0: number): $Borders;
        right(): number;
        bottom(arg0: number): $Borders;
        bottom(): number;
        setTopBottom(arg0: number): $Borders;
        setLeftRight(arg0: number): $Borders;
        setBorders(arg0: number, arg1: number, arg2: number, arg3: number): $Borders;
        setBorders(arg0: number, arg1: number): $Borders;
        setBorders(arg0: number): $Borders;
        constructor(arg0: number, arg1: number, arg2: number, arg3: number);
        set topBottom(value: number);
        set leftRight(value: number);
    }
    export class $ConstrainedGeometry<T extends $ConstrainedGeometry<T>> implements $GuiParent<T> {
        xMax(): number;
        xMin(): number;
        yMax(): number;
        yMin(): number;
        constrain(arg0: $GeoParam_, arg1: $Constraint): T;
        strictMode(arg0: boolean): T;
        setYPos(arg0: number): T;
        xCenter(): number;
        yCenter(): number;
        placeOutside(arg0: $ConstrainedGeometry<never>, arg1: $Constraints$LayoutPos_): T;
        placeOutside(arg0: $ConstrainedGeometry<never>, arg1: $Constraints$LayoutPos_, arg2: number, arg3: number): T;
        placeInside(arg0: $ConstrainedGeometry<never>, arg1: $Constraints$LayoutPos_): T;
        placeInside(arg0: $ConstrainedGeometry<never>, arg1: $Constraints$LayoutPos_, arg2: number, arg3: number): T;
        getChildBounds(): $Rectangle$Mutable;
        clearGeometryCache(): void;
        clearConstraints(): T;
        addBoundsToRect(arg0: $Rectangle$Mutable): $Rectangle$Mutable;
        getEnclosingRect(): $Rectangle$Mutable;
        get(arg0: $GeoParam_): $GeoRef;
        validate(): void;
        getParent(arg0: $GeoParam_): $GeoRef;
        getParent(): $GuiParent<never>;
        setSize(arg0: number, arg1: number): T;
        getPosition(): $Position;
        setWidth(arg0: number): T;
        setHeight(arg0: number): T;
        setPos(arg0: number, arg1: number): T;
        getRectangle(): $Rectangle;
        setXPos(arg0: number): T;
        xSize(): number;
        ySize(): number;
        getValue(arg0: $GeoParam_): number;
        addChild(arg0: $Consumer_<T>): T;
        blockMouseOver(arg0: $GuiElement<never>, arg1: number, arg2: number): boolean;
        onScreenInit(arg0: $Minecraft, arg1: $Font, arg2: number, arg3: number): void;
        isDescendantOf(arg0: $GuiElement<never>): boolean;
        constructor();
        set YPos(value: number);
        get childBounds(): $Rectangle$Mutable;
        get enclosingRect(): $Rectangle$Mutable;
        get position(): $Position;
        set width(value: number);
        set height(value: number);
        get rectangle(): $Rectangle;
        set XPos(value: number);
    }
    export class $Constraint {
        static midPoint(arg0: $GeoRef, arg1: $GeoRef): $ConstraintImpl$MidPoint;
        static midPoint(arg0: $GeoRef, arg1: $GeoRef, arg2: number): $ConstraintImpl$MidPoint;
        static midPoint(arg0: $GeoRef, arg1: $GeoRef, arg2: $Supplier_<number>): $ConstraintImpl$MidPointDynamic;
        static match(arg0: $GeoRef): $ConstraintImpl$Relative;
        static dynamic(arg0: $Supplier_<number>): $ConstraintImpl$Dynamic;
        static between(arg0: $GeoRef, arg1: $GeoRef, arg2: $Supplier_<number>): $ConstraintImpl$BetweenDynamic;
        static between(arg0: $GeoRef, arg1: $GeoRef, arg2: number, arg3: number): $ConstraintImpl$BetweenOffset;
        static between(arg0: $GeoRef, arg1: $GeoRef, arg2: $Supplier_<number>, arg3: $Supplier_<number>): $ConstraintImpl$BetweenDynamic;
        static between(arg0: $GeoRef, arg1: $GeoRef, arg2: number): $ConstraintImpl$Between;
        static literal(arg0: number): $ConstraintImpl$Literal;
        static relative(arg0: $GeoRef, arg1: $Supplier_<number>): $ConstraintImpl$RelativeDynamic;
        static relative(arg0: $GeoRef, arg1: number): $ConstraintImpl$Relative;
    }
    export interface $Constraint {
        get(): number;
        markDirty(): void;
        axis(): $Axis;
    }
    export class $ConstraintImpl$MidPointDynamic extends $ConstraintImpl<$ConstraintImpl$MidPointDynamic> {
        getOffset(): number;
        getStart(): number;
        getEnd(): number;
        constructor(arg0: $GeoRef, arg1: $GeoRef, arg2: $Supplier_<number>);
        get offset(): number;
        get start(): number;
        get end(): number;
    }
    export class $Rectangle {
        static create(arg0: $Position, arg1: $Supplier_<number>, arg2: $Supplier_<number>): $Rectangle;
        static create(arg0: $GuiParent<never>): $Rectangle;
        static create(arg0: number, arg1: number, arg2: number, arg3: number): $Rectangle;
        static create(arg0: $Position, arg1: number, arg2: number): $Rectangle;
    }
    export interface $Rectangle {
        xMax(): number;
        yMax(): number;
        mutable(): $Rectangle$Mutable;
        size(arg0: $Axis_): number;
        min(arg0: $Axis_): number;
        max(arg0: $Axis_): number;
        x(): number;
        contains(arg0: number, arg1: number): boolean;
        combine(...arg0: $Rectangle[]): $Rectangle;
        pos(): $Position;
        y(): number;
        distance(arg0: $Axis_, arg1: $Position): number;
        setSize(arg0: number, arg1: number): $Rectangle;
        intersects(arg0: $Rectangle): boolean;
        intersects(arg0: number, arg1: number, arg2: number, arg3: number): boolean;
        height(): number;
        width(): number;
        intersect(arg0: $Rectangle): $Rectangle;
        setPos(arg0: number, arg1: number): $Rectangle;
        offsetPos(arg0: number, arg1: number): $Rectangle;
        toRect2i(): $Rect2i;
        offsetSize(arg0: number, arg1: number): $Rectangle;
    }
    export class $Position$Mutable implements $Position {
        offset(arg0: number, arg1: number): $Position;
        x(): number;
        set(arg0: number, arg1: number): $Position;
        y(): number;
        get(arg0: $Axis_): number;
        constructor(arg0: number, arg1: number);
    }
    export class $Rectangle$Mutable implements $Rectangle {
        set(arg0: $Rectangle): void;
        combine(...arg0: $Rectangle[]): $Rectangle;
        pos(): $Position;
        setSize(arg0: number, arg1: number): $Rectangle;
        height(): number;
        width(): number;
        intersect(arg0: $Rectangle): $Rectangle;
        immutable(): $Rectangle$Immutable;
        setPos(arg0: number, arg1: number): $Rectangle;
        offsetPos(arg0: number, arg1: number): $Rectangle;
        offsetSize(arg0: number, arg1: number): $Rectangle;
        xMax(): number;
        yMax(): number;
        mutable(): $Rectangle$Mutable;
        size(arg0: $Axis_): number;
        min(arg0: $Axis_): number;
        max(arg0: $Axis_): number;
        x(): number;
        contains(arg0: number, arg1: number): boolean;
        y(): number;
        distance(arg0: $Axis_, arg1: $Position): number;
        intersects(arg0: $Rectangle): boolean;
        intersects(arg0: number, arg1: number, arg2: number, arg3: number): boolean;
        toRect2i(): $Rect2i;
        constructor(arg0: $Position$Mutable, arg1: number, arg2: number);
    }
    export class $ConstraintImpl$Relative extends $ConstraintImpl<$ConstraintImpl$Relative> {
        getOffset(): number;
        constructor(arg0: $GeoRef, arg1: number);
        get offset(): number;
    }
    export class $ConstraintImpl<T extends $ConstraintImpl<never>> implements $Constraint {
        get(): number;
        markDirty(): void;
        precise(): T;
        axis(): $Axis;
        setAxis(arg0: $Axis_): T;
        isPrecise(): boolean;
        constructor();
    }
    export class $GeoParam extends $Enum<$GeoParam> {
        static values(): $GeoParam[];
        static valueOf(arg0: string): $GeoParam;
        static LEFT: $GeoParam;
        static TOP: $GeoParam;
        static RIGHT: $GeoParam;
        static WIDTH: $GeoParam;
        static BOTTOM: $GeoParam;
        static HEIGHT: $GeoParam;
        axis: $Axis;
    }
    /**
     * Values that may be interpreted as {@link $GeoParam}.
     */
    export type $GeoParam_ = "left" | "right" | "width" | "top" | "bottom" | "height";
    export class $ConstraintImpl$Literal extends $ConstraintImpl<$ConstraintImpl$Literal> {
        constructor(arg0: number);
    }
    export class $GuiParent<T extends $GuiParent<never>> {
    }
    export interface $GuiParent<T extends $GuiParent<never>> {
        xMax(): number;
        xMin(): number;
        yMax(): number;
        yMin(): number;
        adoptChild(arg0: $GuiElement<never>): void;
        getModularGui(): $ModularGui;
        get(arg0: $GeoParam_): $GeoRef;
        getValue(arg0: $GeoParam_): number;
        mc(): $Minecraft;
        getChildren(): $List<$GuiElement<never>>;
        removeChild(arg0: $GuiElement<never>): void;
        addChild(arg0: $GuiElement<never>): void;
        addChild(arg0: $Consumer_<T>): T;
        font(): $Font;
        xSize(): number;
        ySize(): number;
        blockMouseOver(arg0: $GuiElement<never>, arg1: number, arg2: number): boolean;
        scaledScreenHeight(): number;
        onScreenInit(arg0: $Minecraft, arg1: $Font, arg2: number, arg3: number): void;
        isDescendantOf(arg0: $GuiElement<never>): boolean;
        scaledScreenWidth(): number;
        get modularGui(): $ModularGui;
        get children(): $List<$GuiElement<never>>;
    }
    export class $ConstraintImpl$Dynamic extends $ConstraintImpl<$ConstraintImpl$Dynamic> {
        constructor(arg0: $Supplier_<number>);
    }
    export class $Position {
        static create(arg0: $GuiParent<never>): $Position;
        static create(arg0: number, arg1: number): $Position;
        static create(arg0: $Supplier_<number>, arg1: $Supplier_<number>): $Position;
    }
    export interface $Position {
        get(arg0: $Axis_): number;
        offset(arg0: number, arg1: number): $Position;
        x(): number;
        y(): number;
    }
    export class $Rectangle$Immutable extends $Record implements $Rectangle {
        position(): $Position;
        pos(): $Position;
        height(): number;
        width(): number;
        xSize(): number;
        ySize(): number;
        xMax(): number;
        yMax(): number;
        mutable(): $Rectangle$Mutable;
        size(arg0: $Axis_): number;
        min(arg0: $Axis_): number;
        max(arg0: $Axis_): number;
        x(): number;
        contains(arg0: number, arg1: number): boolean;
        combine(...arg0: $Rectangle[]): $Rectangle;
        y(): number;
        distance(arg0: $Axis_, arg1: $Position): number;
        setSize(arg0: number, arg1: number): $Rectangle;
        intersects(arg0: $Rectangle): boolean;
        intersects(arg0: number, arg1: number, arg2: number, arg3: number): boolean;
        intersect(arg0: $Rectangle): $Rectangle;
        setPos(arg0: number, arg1: number): $Rectangle;
        offsetPos(arg0: number, arg1: number): $Rectangle;
        toRect2i(): $Rect2i;
        offsetSize(arg0: number, arg1: number): $Rectangle;
        constructor(position: $Position, xSize: number, ySize: number);
    }
    /**
     * Values that may be interpreted as {@link $Rectangle$Immutable}.
     */
    export type $Rectangle$Immutable_ = { ySize?: number, position?: $Position, xSize?: number,  } | [ySize?: number, position?: $Position, xSize?: number, ];
    export class $Axis extends $Enum<$Axis> {
        static values(): $Axis[];
        static valueOf(arg0: string): $Axis;
        opposite(): $Axis;
        static X: $Axis;
        static Y: $Axis;
    }
    /**
     * Values that may be interpreted as {@link $Axis}.
     */
    export type $Axis_ = "x" | "y";
}
