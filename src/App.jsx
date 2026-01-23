import { Box, Button, Toolbar } from "@mui/material"
import { Navbar } from "./components/Navbar"
import { TableData } from "./components/TableData"
import { SampleTable } from "./components/SampleTable"
import { useState } from "react"


function App() {
  const [searchText,setSearchText]=useState("")
  return (
    <>
    <Navbar searchText={searchText} setSearchText={setSearchText}/>
    <Toolbar />
    <Box p={{xs:3}}>
    <TableData searchText={searchText}/>
    </Box>
    <SampleTable />
    </>
  )
}

export default App
