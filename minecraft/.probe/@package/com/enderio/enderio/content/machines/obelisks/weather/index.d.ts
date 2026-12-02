import { $IntFunction } from "@package/java/util/function";
import { $Codec } from "@package/com/mojang/serialization";
import { $Fireworks } from "@package/net/minecraft/world/item/component";
import { $Enum } from "@package/java/lang";
import { $ByteBuf } from "@package/io/netty/buffer";
import { $StringRepresentable } from "@package/net/minecraft/util";
import { $StreamCodec } from "@package/net/minecraft/network/codec";

declare module "@package/com/enderio/enderio/content/machines/obelisks/weather" {
    export class $WeatherChangeRecipe$WeatherMode extends $Enum<$WeatherChangeRecipe$WeatherMode> implements $StringRepresentable {
        getFireworks(): $Fireworks;
        static values(): $WeatherChangeRecipe$WeatherMode[];
        static valueOf(arg0: string): $WeatherChangeRecipe$WeatherMode;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static RAIN: $WeatherChangeRecipe$WeatherMode;
        static CODEC: $Codec<$WeatherChangeRecipe$WeatherMode>;
        static SURPRISE: $Fireworks;
        static LIGHTNING: $WeatherChangeRecipe$WeatherMode;
        static BY_ID: $IntFunction<$WeatherChangeRecipe$WeatherMode>;
        static SURPRISE_2: $Fireworks;
        static CLEAR: $WeatherChangeRecipe$WeatherMode;
        static STREAM_CODEC: $StreamCodec<$ByteBuf, $WeatherChangeRecipe$WeatherMode>;
        get fireworks(): $Fireworks;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $WeatherChangeRecipe$WeatherMode}.
     */
    export type $WeatherChangeRecipe$WeatherMode_ = "clear" | "rain" | "lightning";
}
