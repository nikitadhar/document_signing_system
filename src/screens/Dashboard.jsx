import React, { useState } from 'react'
import { StatCard } from '../components/StyledComponents'
import { Box, Button, Table, TableCell, TableHead, TableRow, Typography } from '@mui/material'
import { styled } from '@mui/material/styles';
import axios from "axios";
import { useAuth } from '../modules/context/AuthContext';
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
export default function Dashboard() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const auth = useAuth();
  console.log("auth...", auth)
  const handleUpload = async (e) => {
    console.log("upoad..........")
    e.preventDefault();

    if (!title) {
      alert("Please enter document title");
      return;
    }

    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", title); formData.append("pdf", file);
      const response = await axios.post(`/doc/upload/${auth?.user?.userId}`, formData, { withCredentials: true, headers: { "Content-Type": "multipart/form-data", }, }); console.log(response.data);
      alert("Document uploaded successfully");

      setTitle("");
      setFile(null);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Upload failed"
      );
    } finally {
      setLoading(false);
    }

  };
  const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Documents" value="24" />
        <StatCard title="Pending" value="6" />
        <StatCard title="Signed" value="15" />
        <StatCard title="Drafts" value="3" />
      </div>
      {/* // UPLOAD A DOCUMENT */}
      <div className="border-2 border-dashed rounded-xl p-10 text-center">
        <Box

          component="form"
          onSubmit={handleUpload}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <input
            type="text"
            placeholder="Document Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="border p-2 rounded"
          />
          <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} />
          <Button
            type="submit" disabled={loading}
            // component="label"s
            // role={undefined}
            variant="contained"s
            tabIndex={-1}
          // startIcon={<CloudUploadIcon />}

          >
            {loading ? "Uploading..." : "Upload Document"}
            {/* <VisuallyHiddenInput
    type="file"
    onChange={(event) => console.log(event.target.files)}
    multiple
  /> */}
          </Button>
        </Box>
      </div>
      {/* // ALL DOCUMENT TABLE */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Document</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
      </Table>
    </div>
  )
}
