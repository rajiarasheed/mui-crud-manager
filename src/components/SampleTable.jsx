import {
  Box,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Pagination,
  Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";

import { useState } from "react";
import { rows as initialRows } from "./data";

const statusColor = (status) => {
  if (status === "Active") return "success";
  if (status === "Pending") return "warning";
  if (status === "Inactive") return "error";
};

export const SampleTable = () => {
  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  const handlePageChange = (e, value) => {
    setPage(value);
  };

  const paginatedRows = initialRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <Paper sx={{ p: 2 }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell><b>Value</b></TableCell>
              <TableCell align="center"><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell>
                  <Stack direction="row" alignItems="center" spacing={1}>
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
                    {row.name}
                  </Stack>
                </TableCell>

                <TableCell>
                  <Chip
                    label={row.status}
                    color={statusColor(row.status)}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>

                <TableCell>{row.value}</TableCell>

                <TableCell align="center">
                  <IconButton size="small">
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small">
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small">
                    <VisibilityIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Stack alignItems="center" mt={2}>
        <Pagination
          count={Math.ceil(initialRows.length / rowsPerPage)}
          page={page}
          onChange={handlePageChange}
          color="primary"
        />
      </Stack>
    </Paper>
  );
};
