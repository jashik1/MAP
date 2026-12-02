import { $Component_, $FormattedText, $Component } from "@package/net/minecraft/network/chat";
import { $BooleanConsumer_, $TooltipList } from "@package/dev/ftb/mods/ftblibrary/util";
import { $Minecraft } from "@package/net/minecraft/client";
import { $Window } from "@package/com/mojang/blaze3d/platform";
import { $List, $List_ } from "@package/java/util";
import { $FormattedCharSequence_ } from "@package/net/minecraft/util";
import { $PositionedIngredient } from "@package/dev/ftb/mods/ftblibrary/util/client";
import { $Consumer_, $BooleanSupplier_ } from "@package/java/util/function";
import { $Screen } from "@package/net/minecraft/client/gui/screens";
import { $Color4I, $ImageIcon, $Icon } from "@package/dev/ftb/mods/ftblibrary/icon";
import { $Iterable_, $Enum, $Runnable_, $Comparable, $Object, $Runnable } from "@package/java/lang";
import { $Font, $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $Key, $KeyModifiers, $MouseButton } from "@package/dev/ftb/mods/ftblibrary/ui/input";
export * as input from "@package/dev/ftb/mods/ftblibrary/ui/input";

declare module "@package/dev/ftb/mods/ftblibrary/ui" {
    export class $ContextMenu extends $ModalPanel implements $PopupMenu {
        getModalPanel(): $ModalPanel;
        setMaxRows(maxRows: number): void;
        setDrawVerticalSeparators(drawVerticalSeparators: boolean): void;
        hasIcons(): boolean;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel, i: $List_<$ContextMenuItem>);
        get modalPanel(): $ModalPanel;
        set maxRows(value: number);
        set drawVerticalSeparators(value: boolean);
    }
    export class $Panel extends $Widget {
        setOnlyRenderWidgetsInside(value: boolean): void;
        drawOffsetBackground(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        getOnlyRenderWidgetsInside(): boolean;
        isMouseOverAnyWidget(): boolean;
        drawBackground(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        setOnlyInteractWithWidgetsInside(value: boolean): void;
        getOnlyInteractWithWidgetsInside(): boolean;
        refreshWidgets(): void;
        getScrollStep(): number;
        scrollPanel(xDelta: number, yDelta: number): boolean;
        setScrollStep(s: number): void;
        getContentWidth(): number;
        movePanelScroll(dx: number, dy: number): boolean;
        alignWidgets(): void;
        add(widget: $Widget): void;
        addAll(list: $Iterable_<$Widget>): void;
        addAll(...widgets: $Widget[]): void;
        setOffset(flag: boolean): void;
        getWidgets(): $List<$Widget>;
        clearWidgets(): void;
        align(layout: $WidgetLayout_): number;
        getContentHeight(): number;
        addWidgets(): void;
        getScrollY(): number;
        getScrollX(): number;
        setScrollX(scroll: number): void;
        drawWidget(graphics: $GuiGraphics, theme: $Theme, widget: $Widget, x: number, y: number, w: number, h: number): void;
        isOffset(): boolean;
        setScrollY(scroll: number): void;
        getWidget(index: number): $Widget;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel);
        get mouseOverAnyWidget(): boolean;
        get contentWidth(): number;
        get widgets(): $List<$Widget>;
        get contentHeight(): number;
    }
    export class $WidgetType extends $Enum<$WidgetType> {
        static mouseOver(mouseOver: boolean): $WidgetType;
        static values(): $WidgetType[];
        static valueOf(name: string): $WidgetType;
        static DISABLED: $WidgetType;
        static MOUSE_OVER: $WidgetType;
        static NORMAL: $WidgetType;
    }
    /**
     * Values that may be interpreted as {@link $WidgetType}.
     */
    export type $WidgetType_ = "normal" | "mouse_over" | "disabled";
    export class $Theme {
        drawContextMenuBackground(graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        drawPanelBackground(graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        drawScrollBarBackground(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        getFontHeight(): number;
        getStringWidth(text: $FormattedCharSequence_): number;
        getStringWidth(text: $FormattedText): number;
        getStringWidth(text: string): number;
        drawSlot(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        drawTextBox(graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        trimStringToWidth(text: string, width: number): string;
        trimStringToWidth(text: $FormattedText, width: number): $FormattedText;
        getContentColor(type: $WidgetType_): $Color4I;
        drawScrollBar(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_, vertical: boolean): void;
        drawCheckbox(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_, selected: boolean, radioButton: boolean): void;
        drawContainerSlot(graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        drawHorizontalTab(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, selected: boolean): void;
        getInvertedContentColor(): $Color4I;
        trimStringToWidthReverse(text: string, width: number): string;
        listFormattedStringToWidth(text: $FormattedText, width: number): $List<$FormattedText>;
        drawCheckboxBackground(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, radioButton: boolean): void;
        drawString(graphics: $GuiGraphics, text: $Object, x: number, y: number, flags: number): number;
        drawString(graphics: $GuiGraphics, text: $Object, x: number, y: number): number;
        drawString(graphics: $GuiGraphics, text: $Object, x: number, y: number, color: $Color4I, flags: number): number;
        getFont(): $Font;
        drawWidget(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        drawGui(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        drawButton(graphics: $GuiGraphics, x: number, y: number, w: number, h: number, type: $WidgetType_): void;
        static MOUSE_OVER: number;
        static BACKGROUND_SQUARES: $ImageIcon;
        static CENTERED: number;
        static SHADOW: number;
        static CENTERED_V: number;
        static DARK: number;
        static renderDebugBoxes: boolean;
        static UNICODE: number;
        static DEFAULT: $Theme;
        constructor();
        get fontHeight(): number;
        get invertedContentColor(): $Color4I;
        get font(): $Font;
    }
    export class $BaseScreen extends $Panel {
        usePreviousScreenOnBack(): boolean;
        drawDefaultBackground(graphics: $GuiGraphics): boolean;
        openContextMenu(menuItems: $List_<$ContextMenuItem>): $ContextMenu;
        openContextMenu(newContextMenu: $ContextMenu): void;
        setRenderBlur(renderBlur: boolean): void;
        anyModalPanelOpen(): boolean;
        shouldRenderBlur(): boolean;
        popModalPanel(): $ModalPanel;
        closeModalPanel(panel: $ModalPanel): void;
        setPreviousScreen(prevScreen: $Screen): void;
        getPrevScreen(): $Screen;
        onClosedByKey(key: $Key): boolean;
        openDropdownMenu(dropDownMenu: $DropDownMenu): void;
        openDropdownMenu(menuItems: $List_<$ContextMenuItem>): $DropDownMenu;
        doesGuiPauseGame(): boolean;
        drawForeground(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        getMaxZLevel(): number;
        getContextMenu(): ($ModalPanel) | undefined;
        openYesNoFull(title: $Component_, desc: $Component_, callback: $BooleanConsumer_): void;
        setFocusedWidget(widget: $Widget): void;
        openPopupMenu(popupMenu: $PopupMenu_): void;
        drawModalPanels(graphics: $GuiGraphics, theme: $Theme): void;
        getMinecraft(): $Minecraft;
        onPostInit(): void;
        onInit(): boolean;
        shouldCloseOnEsc(): boolean;
        isMouseOver(x: number, y: number, w: number, h: number): boolean;
        isMouseOver(widget: $Widget): boolean;
        getTheme(): $Theme;
        updateGui(mx: number, my: number, pt: number): void;
        initGui(): void;
        onBack(): void;
        openYesNo(title: $Component_, desc: $Component_, callback: $Runnable_): void;
        pushModalPanel(modalPanel: $ModalPanel): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(previousScreen: $Screen);
        constructor();
        set renderBlur(value: boolean);
        set previousScreen(value: $Screen);
        get prevScreen(): $Screen;
        get maxZLevel(): number;
        get contextMenu(): ($ModalPanel) | undefined;
        set focusedWidget(value: $Widget);
        get minecraft(): $Minecraft;
        get theme(): $Theme;
    }
    export class $Button$Builder {
        withIcon(icon: $Icon): $Button$Builder;
        withExtraTooltipLines(extraTooltips: $Consumer_<$TooltipList>): $Button$Builder;
        drawBackground(drawBackground: boolean): $Button$Builder;
        withLabel(label: $Component_): $Button$Builder;
        enabledWhen(enabledPredicate: $BooleanSupplier_): $Button$Builder;
        build(): $Button;
        withDisabledIcon(disabledIcon: $Icon): $Button$Builder;
        withCenteredTitle(centred: boolean): $Button$Builder;
        visibleWhen(visbilityPredicate: $BooleanSupplier_): $Button$Builder;
        constructor(parent: $Panel, onClicked: $Consumer_<$MouseButton>);
    }
    export class $ModalPanel extends $Panel {
        setExtraZlevel(extraZlevel: number): void;
        getExtraZlevel(): number;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel);
    }
    export class $IScreenWrapper {
    }
    export interface $IScreenWrapper extends $IOpenableScreen {
        openGui(): void;
        getGui(): $BaseScreen;
        closeGui(openPrevScreen: boolean): void;
        get gui(): $BaseScreen;
    }
    /**
     * Values that may be interpreted as {@link $IScreenWrapper}.
     */
    export type $IScreenWrapper_ = (() => $BaseScreen);
    export class $CursorType extends $Enum<$CursorType> {
        static values(): $CursorType[];
        static valueOf(name: string): $CursorType;
        static set(type: $CursorType_): void;
        static VRESIZE: $CursorType;
        static ARROW: $CursorType;
        static MOVE: $CursorType;
        static CROSSHAIR: $CursorType;
        static IBEAM: $CursorType;
        static HRESIZE: $CursorType;
        static HAND: $CursorType;
    }
    /**
     * Values that may be interpreted as {@link $CursorType}.
     */
    export type $CursorType_ = "arrow" | "ibeam" | "crosshair" | "hand" | "hresize" | "vresize" | "move";
    export class $Button extends $Widget {
        drawBackground(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        setForceButtonSize(forceButtonSize: boolean): $Button;
        static builder(parent: $Panel, onClicked: $Consumer_<$MouseButton>): $Button$Builder;
        drawIcon(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        setTitle(s: $Component_): $Button;
        setIcon(i: $Icon): $Button;
        onClicked(arg0: $MouseButton): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel, t: $Component_, i: $Icon);
        constructor(panel: $Panel);
        set forceButtonSize(value: boolean);
        set title(value: $Component_);
        set icon(value: $Icon);
    }
    export class $DropDownMenu extends $ModalPanel implements $PopupMenu {
        getModalPanel(): $ModalPanel;
        setMaxHeightPercent(maxHeightPercent: number): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(panel: $Panel, i: $List_<$ContextMenuItem>);
        get modalPanel(): $ModalPanel;
        set maxHeightPercent(value: number);
    }
    export class $IOpenableScreen {
    }
    export interface $IOpenableScreen extends $Runnable {
        openGui(): void;
        closeContextMenu(): void;
        openGuiLater(): void;
        run(): void;
        openAfter(runnable: $Runnable_): $Runnable;
        closeGui(openPrevScreen: boolean): void;
        closeGui(): void;
    }
    /**
     * Values that may be interpreted as {@link $IOpenableScreen}.
     */
    export type $IOpenableScreen_ = (() => void);
    export class $WidgetLayout {
        static VERTICAL: $WidgetLayout;
        static NO_PADDING: $WidgetLayout$Padding;
        static HORIZONTAL: $WidgetLayout;
        static NONE: $WidgetLayout;
    }
    export interface $WidgetLayout {
        getLayoutPadding(): $WidgetLayout$Padding;
        align(arg0: $Panel): number;
        get layoutPadding(): $WidgetLayout$Padding;
    }
    /**
     * Values that may be interpreted as {@link $WidgetLayout}.
     */
    export type $WidgetLayout_ = ((arg0: $Panel) => number);
    export class $PopupMenu {
    }
    export interface $PopupMenu {
        getModalPanel(): $ModalPanel;
        get modalPanel(): $ModalPanel;
    }
    /**
     * Values that may be interpreted as {@link $PopupMenu}.
     */
    export type $PopupMenu_ = (() => $ModalPanel);
    export class $ContextMenuItem implements $Comparable<$ContextMenuItem> {
        static subMenu(title: $Component_, icon: $Icon, subItems: $List_<$ContextMenuItem>): $ContextMenuItem;
        addMouseOverText(list: $TooltipList): void;
        createWidget(panel: $ContextMenu): $Widget;
        getYesNoText(): $Component;
        compareTo(o: $ContextMenuItem): number;
        isEnabled(): boolean;
        static separator(): $ContextMenuItem;
        getIcon(): $Icon;
        drawIcon(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        getTitle(): $Component;
        static title(title: $Component_): $ContextMenuItem;
        setEnabled(enabled: boolean): $ContextMenuItem;
        onClicked(button: $Button, panel: $Panel, mouseButton: $MouseButton): void;
        isClickable(): boolean;
        setYesNoText(s: $Component_): $ContextMenuItem;
        setCloseMenu(v: boolean): $ContextMenuItem;
        static SEPARATOR: $ContextMenuItem;
        constructor(title: $Component_, icon: $Icon, callback: $Consumer_<$Button>);
        get icon(): $Icon;
        get clickable(): boolean;
        set closeMenu(value: boolean);
    }
    export class $Widget$DrawLayer extends $Enum<$Widget$DrawLayer> {
        static values(): $Widget$DrawLayer[];
        static valueOf(name: string): $Widget$DrawLayer;
        static FOREGROUND: $Widget$DrawLayer;
        static BACKGROUND: $Widget$DrawLayer;
    }
    /**
     * Values that may be interpreted as {@link $Widget$DrawLayer}.
     */
    export type $Widget$DrawLayer_ = "background" | "foreground";
    export class $Widget implements $IScreenWrapper, $Comparable<$Widget> {
        getGui(): $BaseScreen;
        static setClipboardString(string: string): void;
        static getClipboardString(): string;
        shouldAddMouseOverText(): boolean;
        acceptGhostIngredient(ingredient: $Object): void;
        isGhostIngredientTarget(ingredient: $Object): boolean;
        getIngredientUnderMouse(): ($PositionedIngredient) | undefined;
        static isCtrlKeyDown(): boolean;
        playClickSound(): void;
        addMouseOverText(list: $TooltipList): void;
        updateMouseOver(mouseX: number, mouseY: number): void;
        mouseDoubleClicked(button: $MouseButton): boolean;
        getDrawLayer(): $Widget$DrawLayer;
        static isMouseButtonDown(button: $MouseButton): boolean;
        setPosAndSize(x: number, y: number, w: number, h: number): $Widget;
        collidesWith(x: number, y: number, w: number, h: number): boolean;
        getWidgetType(): $WidgetType;
        setDrawLayer(drawLayer: $Widget$DrawLayer_): void;
        checkMouseOver(mouseX: number, mouseY: number): boolean;
        mousePressed(button: $MouseButton): boolean;
        handleClick(click: string): boolean;
        handleClick(scheme: string, path: string): boolean;
        compareTo(widget: $Widget): number;
        isEnabled(): boolean;
        getParent(): $Panel;
        setSize(w: number, h: number): void;
        getWidth(): number;
        getHeight(): number;
        setWidth(v: number): void;
        setHeight(v: number): void;
        static isKeyDown(key: number): boolean;
        setPos(x: number, y: number): void;
        getTitle(): $Component;
        tick(): void;
        mouseDragged(button: number, dragX: number, dragY: number): boolean;
        keyReleased(key: $Key): void;
        /**
         * @deprecated
         */
        mouseScrolled(yDelta: number): boolean;
        mouseScrolled(mouseX: number, mouseY: number, xDelta: number, yDelta: number): boolean;
        mouseReleased(button: $MouseButton): void;
        isMouseOver(): boolean;
        getY(): number;
        getCursor(): $CursorType;
        draw(graphics: $GuiGraphics, theme: $Theme, x: number, y: number, w: number, h: number): void;
        getMouseY(): number;
        getMouseX(): number;
        getPosX(): number;
        onClosed(): void;
        getPosY(): number;
        shouldDraw(): boolean;
        getPartialTicks(): number;
        /**
         * @deprecated
         */
        getScreen(): $Window;
        setX(v: number): void;
        setY(v: number): void;
        keyPressed(key: $Key): boolean;
        charTyped(c: string, modifiers: $KeyModifiers): boolean;
        static isShiftKeyDown(): boolean;
        getX(): number;
        getWindow(): $Window;
        openGui(): void;
        closeGui(openPrevScreen: boolean): void;
        closeContextMenu(): void;
        openGuiLater(): void;
        run(): void;
        openAfter(runnable: $Runnable_): $Runnable;
        closeGui(): void;
        posX: number;
        posY: number;
        width: number;
        height: number;
        constructor(p: $Panel);
        get gui(): $BaseScreen;
        get ingredientUnderMouse(): ($PositionedIngredient) | undefined;
        static get ctrlKeyDown(): boolean;
        get widgetType(): $WidgetType;
        get enabled(): boolean;
        get parent(): $Panel;
        get title(): $Component;
        get mouseOver(): boolean;
        get cursor(): $CursorType;
        get mouseY(): number;
        get mouseX(): number;
        get partialTicks(): number;
        get screen(): $Window;
        static get shiftKeyDown(): boolean;
        get window(): $Window;
    }
}
