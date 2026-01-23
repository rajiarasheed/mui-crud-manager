import api from "../api/rows";
import {
  Add,
  Check,
  Delete,
  DeleteOutline,
  Edit,
  EditOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";
import {
  Paper,
  Table,
  TableContainer,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableSortLabel,
  IconButton,
  Typography,
  Dialog,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  DialogTitle,
  Fab,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
  Pagination,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { rows as initialRows } from "./data";
export const TableData = ({ searchText }) => {
  // function createData(id, name, status, date, action) {
  //   return { id, name, status, date, action };
  // }

  // ✅ MAIN DATA STATE
  const [rows, setRows] = useState(initialRows); //dynamic rows
  const [page, setPage] = useState(1);
  const rowsPerPage = 4;

  // filter,sort,pagination
  const filteredRows = rows.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase()),
  );
  // handle page change
  const handlePageChange = (e, value) => {
    setPage(value);
  };

  // sorting
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");

  // Edit
  const [openEdit, setOpenEdit] = useState(false);
  const [editRow, setEditRow] = useState("");
  const [editName, setEditName] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [editDate, setEditDate] = useState("");

  // view
  const [openView, setOpenView] = useState(false);
  const [viewRow, setViewRow] = useState("");

  // add
  const [openAdd, setOpenAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [newDate, setNewDate] = useState("");

  useEffect(() => {
    fetchRows();
  }, []);
  const fetchRows = async () => {
    const res = await api.get("/rows");
    setRows(res.data);
  };

  // const [rows, setRows] = useState([
  //   createData(1, "anju", "active", 12, "action"),
  //   createData(2, "chikku", "active", 123, "action"),
  //   createData(3, "asif", "active", 123, "action"),
  //   createData(4, "anu", "active", 1, "action"),
  // ]);

  // sorting
  const handleSort = (column) => {
    setOrder(order === "asc" ? "desc" : "asc");
    setOrderBy(column);
  };
  const sortedRows = [...filteredRows].sort((a, b) => {
    if (order === "asc") {
      return a[orderBy] > b[orderBy] ? 1 : -1;
    } else {
      return a[orderBy] < b[orderBy] ? 1 : -1;
    }
  });

  const handleOpenAdd = () => {
    setOpenAdd(true);
  };
  const handleSaveAdd = async () => {
    // const newId = rows.length ? rows[rows.length - 1].id + 1 : 1;
    // const newRow = createData(newId, newName, newStatus, newDate);
    const newRow = {
      name: newName,
      status: newStatus,
      date: newDate,
    };
    const res = await api.post(`/rows`, newRow);
    // setRows([...rows, res.data]);
    await fetchRows();

    handleCloseAdd();
  };
  const handleCloseAdd = () => {
    setOpenAdd(false);
    setNewName("");
    setNewStatus("");
    setNewDate("");
  };
  const handleOpenEdit = (row) => {
    setEditRow(row);
    setEditName(row.name);
    setEditStatus(row.status);
    setEditDate(row.date);
    setOpenEdit(true);
  };
  const handleSaveEdit = async () => {
    const updatedRow = {
      ...editRow,
      name: editName,
      status: editStatus,
      date: editDate,
    };
    const res = await api.put(`/rows/${editRow.id}`, updatedRow);
    setRows(rows.map((r) => (r.id === res.data.id ? res.data : r)));
    setOpenEdit(false);
  };
  const handleView = (row) => {
    setViewRow(row);
    setOpenView(true);
  };

  // delete
  const handleDelete = async (id) => {
    await api.delete(`/rows/${id}`);
    setRows(rows.filter((row) => row.id !== id));
    // Adjusting page
    const maxPage = Math.ceil(updatedRows.length / rowsPerPage);
    if (page > maxPage) setPage(maxPage);
  };
  const paginatedRows = sortedRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage,
  );
  const StatusChip = ({ status }) => {
    let color = "default";
    if (status === "active") color = "success";
    else if (status === "pending") color = "warning";
    else color = "error";

    return <Chip label={status} color={color} size="small" />;
  };
  const statusColor = (status) => {
    if (status === "active") return "success";
    if (status === "eending") return "warning";
    if (status === "inactive") return "error";
  };
  return (
    <>
      <Paper sx={{ p: 2 }}>
        <TableContainer>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Fab
              color="primary"
              aria-label="add"
              sx={{ mb: 2 }}
              onClick={() => handleOpenAdd()}
            >
              <Add />
            </Fab>
          </Box>
          <Table sx={{ maxWidth: "100%" }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel onClick={() => handleSort("name")}>
                    Name
                  </TableSortLabel>
                </TableCell>
                <TableCell align="left">Status</TableCell>
                <TableCell align="right">
                  <TableSortLabel onClick={() => handleSort("date")}>
                    Date
                  </TableSortLabel>
                </TableCell>

                <TableCell align="right">Sort</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedRows.map((row, index) => (
                <TableRow
                  key={row.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell>{row.name}</TableCell>
                  <TableCell align="center">
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      gap={2}
                      
                    >
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          bgcolor:
                            statusColor(row.status) === "success"
                              ? "green"
                              : statusColor(row.status) === "warning"
                                ? "orange"
                                : "red",
                        }}
                      />
                      {row.status}
                    </Stack>
                  </TableCell>

                  {/* <TableCell>{row.name}</TableCell> */}
                  {/* <TableCell align="right">
                  <StatusChip status={row.status} /></TableCell> */}
                  <TableCell align="right">{row.date}</TableCell>
                  <TableCell align="right">{index + 1}</TableCell>
                  <TableCell align="right">
                    <IconButton sx={{ mr: 2 }}>
                      <EditOutlined
                        fontSize="small"
                        titleAccess="edit"
                        onClick={() => handleOpenEdit(row)}
                      />
                    </IconButton>
                    {/* <Check /> */}
                    <IconButton sx={{ mr: 2 }}>
                      <DeleteOutline
                        fontSize="small"
                        titleAccess="delete"
                        onClick={() => handleDelete(row.id)}
                      />
                    </IconButton>
                    <IconButton>
                      <VisibilityOutlined
                        fontSize="small"
                        titleAccess="view"
                        onClick={() => handleView(row)}
                      />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {paginatedRows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No rows found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {/* Pagination */}
        <Stack alignItems="center" mt={2}>
          <Pagination
            count={Math.ceil(rows.length / rowsPerPage)}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Stack>
      </Paper>

      {/* Add Modal */}

      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth>
        <DialogTitle>Add New</DialogTitle>
        <DialogContent
          dividers
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TextField
            fullWidth
            label="name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          {/* <TextField
            fullWidth
            label="status"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
          /> */}
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              label="status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => setOpenAdd(false)}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => handleSaveAdd()}
            // onClick={()=>console.log(newName)
            // }
          >
            Add
          </Button>
          {/* <Button variant="contained" onClick={hansleSaveEdit}>Submit</Button> */}
        </DialogActions>
      </Dialog>

      {/* Edit Modal */}

      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth>
        <DialogTitle>Update It</DialogTitle>
        <DialogContent
          dividers
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TextField
            fullWidth
            label="name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              label="status"
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="date"
            value={editDate}
            onChange={(e) => setEditDate(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => setOpenEdit(false)}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => handleSaveEdit()}
          >
            Submit
          </Button>
          {/* <Button variant="contained" onClick={hansleSaveEdit}>Submit</Button> */}
        </DialogActions>
      </Dialog>

      {/* View Modal */}

      <Dialog open={openView} onClose={() => setOpenView(false)} fullWidth>
        <DialogTitle>Update It</DialogTitle>
        <DialogContent
          dividers
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TextField fullWidth label="name" value={viewRow.name || ""} />
          <TextField fullWidth label="date" value={viewRow.date || ""} />
          <TextField fullWidth label="status" value={viewRow.status || ""} />
        </DialogContent>
        <DialogActions>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => setOpenView(false)}
          >
            Cancel
          </Button>
          {/* <Button variant="contained" onClick={hansleSaveEdit}>Submit</Button> */}
        </DialogActions>
      </Dialog>
    </>
  );
};
