import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Player {
    name: string;
    rank: bigint;
    score: bigint;
    kills: bigint;
}
export interface Feature {
    title: string;
    description: string;
}
export interface Character {
    bio: string;
    name: string;
    role: string;
    ability: string;
}
export interface Registration {
    name: string;
    email: string;
}
export interface backendInterface {
    getCharacters(): Promise<Array<Character>>;
    getFeatures(): Promise<Array<Feature>>;
    getRegistrations(): Promise<Array<Registration>>;
    getTopPlayers(count: bigint): Promise<Array<Player>>;
    getTotalRegistrations(): Promise<bigint>;
    preRegister(name: string, email: string): Promise<void>;
}
