
import "./config/.env.js"
import { app } from "./app.js"
import { Connect_DB } from "./db/index.js"


Connect_DB().then(() => {

    const PORT = process.env.PORT || 4000 
    app.listen(PORT, () => {

        console.log(`server listening at port http://localhost:${PORT}`);

    } )
    
} )
.catch((error) => {

    console.log(`mongodb connection failed`,error);
    
} )
