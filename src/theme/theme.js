import { createTheme } from "@mui/material";

const theme=createTheme({
    typography:{
        fontFamily:"Roboto, Arial, sans-serif"
    },
    palette:{
        primary:{
            main:'#ffffff'
        },
        secondary:{
            main:'#4d5cfc'
        },
        other:{
            main:'#0cd5f9'
        }
    }
})

export default theme;