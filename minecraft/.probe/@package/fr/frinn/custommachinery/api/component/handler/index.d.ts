import { $IMachineComponent } from "@package/fr/frinn/custommachinery/api/component";
import { $List } from "@package/java/util";

declare module "@package/fr/frinn/custommachinery/api/component/handler" {
    export class $IComponentHandler<T extends $IMachineComponent> {
    }
    export interface $IComponentHandler<T extends $IMachineComponent> extends $IMachineComponent {
        getComponentForID(arg0: string): (T) | undefined;
        getComponents(): $List<T>;
        get components(): $List<T>;
    }
}
