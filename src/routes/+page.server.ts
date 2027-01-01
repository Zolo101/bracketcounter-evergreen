import Pocketbase from "pocketbase";
// import { getOnlineUsers } from "#lib/server/analytics";
import type { SocketMessageData } from "#lib/types.ts";

export async function load() {
    const client = new Pocketbase("https://cdn.zelo.dev");
    const bc = client.collection<SocketMessageData>("bracketcounter");

    const { buffer } = await bc.getOne("d6k04g6o6uvo3ij");
    return { buffer };
}
