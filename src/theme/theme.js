import { createTheme } from "@mui/material";

const theme=createTheme({
    typography:{
        fontFamily:"Roboto, Arial, sans-serif"
    },
    palette:{
        primary:{
            main:'#4d5cfc'
        },
        secondary:{
            main:'#19238de3'
        },
        other:{
            main:'#ed0909'
        }
    }
})

export default theme;