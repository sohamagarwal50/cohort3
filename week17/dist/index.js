import { Client } from "pg";
const pgClient = new Client("postgresql://neondb_owner:npg_6wRfN4mkEnqz@ep-sweet-leaf-a1x0yf1v-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require");
async function main() {
    await pgClient.connect();
    const response = await pgClient.query("select * from playing_with_neon");
    console.log(response);
}
main();
//# sourceMappingURL=index.js.map