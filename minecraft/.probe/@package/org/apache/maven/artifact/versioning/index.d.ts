import { $List_, $List } from "@package/java/util";
import { $Comparable } from "@package/java/lang";
import { $Artifact } from "@package/org/apache/maven/artifact";

declare module "@package/org/apache/maven/artifact/versioning" {
    export class $ArtifactVersion {
    }
    export interface $ArtifactVersion extends $Comparable<$ArtifactVersion> {
        getMajorVersion(): number;
        getMinorVersion(): number;
        parseVersion(arg0: string): void;
        getBuildNumber(): number;
        getQualifier(): string;
        getIncrementalVersion(): number;
        get majorVersion(): number;
        get minorVersion(): number;
        get buildNumber(): number;
        get qualifier(): string;
        get incrementalVersion(): number;
    }
    export class $VersionRange {
        /**
         * @deprecated
         */
        cloneOf(): $VersionRange;
        restrict(arg0: $VersionRange): $VersionRange;
        getRestrictions(): $List<$Restriction>;
        matchVersion(arg0: $List_<$ArtifactVersion>): $ArtifactVersion;
        containsVersion(arg0: $ArtifactVersion): boolean;
        static createFromVersion(arg0: string): $VersionRange;
        hasRestrictions(): boolean;
        getSelectedVersion(arg0: $Artifact): $ArtifactVersion;
        isSelectedVersionKnown(arg0: $Artifact): boolean;
        getRecommendedVersion(): $ArtifactVersion;
        static createFromVersionSpec(arg0: string): $VersionRange;
        get restrictions(): $List<$Restriction>;
        get recommendedVersion(): $ArtifactVersion;
    }
    export class $Restriction {
        getLowerBound(): $ArtifactVersion;
        containsVersion(arg0: $ArtifactVersion): boolean;
        getUpperBound(): $ArtifactVersion;
        isUpperBoundInclusive(): boolean;
        isLowerBoundInclusive(): boolean;
        static EVERYTHING: $Restriction;
        constructor(arg0: $ArtifactVersion, arg1: boolean, arg2: $ArtifactVersion, arg3: boolean);
        get lowerBound(): $ArtifactVersion;
        get upperBound(): $ArtifactVersion;
        get upperBoundInclusive(): boolean;
        get lowerBoundInclusive(): boolean;
    }
}
