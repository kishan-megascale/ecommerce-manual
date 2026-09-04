
import "./config/env.js"
import { app } from "./app.js"
import { Connect_DB } from "./db/index.js"
import env from "./config/env.js"


Connect_DB().then(() => {

    
    app.listen(env.port, () => {

        console.log(`server listening at port http://localhost:${env.port}`);

    } )
    
} )
.catch((error) => {

    console.log(`mongodb connection failed`,error);
    
} )
