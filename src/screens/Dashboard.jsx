import React, { useEffect, useState } from 'react'
import { StatCard } from '../components/StyledComponents'
import { Box, Button, Card, CardContent, IconButton, Table, TableBody, TableCell, TableHead, TableRow, Tooltip, Typography } from '@mui/material'
import { styled } from '@mui/material/styles';
import axios from "axios";
import { useAuth } from '../modules/context/AuthContext';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import BorderColorOutlinedIcon from '@mui/icons-material/BorderColorOutlined';
import SignDoc from '../components/SignDoc';
import PdfViewer from '../components/PdfViewer';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { baseURL } from '../App';
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
export default function Dashboard() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [allDocs, setAllDocs] = useState([]);
  const [open, setOpen] = useState(false);
  const [openPdf, setOpenPdf] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [docCount, setDocCount] = useState({});
  const [docId, setDocId] = useState("");
  const auth = useAuth();
  const navigate = useNavigate();
  const [signature, setSignature] = useState("");
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!title) {
      toast.error("Please enter document title");
      return;
    }
    if (!file) {
      toast.error("Please select a PDF file");
      return;
    }
    try {
      setLoading(true);
      console.log("auth...",auth?.user?.userId)
      const formData = new FormData();
      formData.append("title", title); 
      formData.append("pdf", file);
      const response = await axios.post(`/doc/upload/${auth?.user?.userId}`, formData, { withCredentials: true, headers: { "Content-Type": "multipart/form-data", }, }); 
      toast.success("Document uploaded successfully");
      getAllDocumentsByUserId();
      setTitle("");
      setFile(null);
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
        "Upload failed"
      );
    } finally {
      setLoading(false);
    }
  };
  const getAllDocumentsByUserId = async () => {
    const response = await axios.get(`/doc/my-documents`)
    if (response?.status === 200) {
      setAllDocs(response?.data?.documents)
    }

  };
  const handleDownloadDocument = async (id) => {
    try {
      const response = await axios.get(`/doc/download/${id}`,
        {
          responseType: "blob",
          withCredentials: true,
        }
      )
      if (response?.status === 200) {
        const url = window.URL.createObjectURL(
          new Blob([response?.data], {
            type: "application/pdf",
          })
        );
        const link = document.createElement("a");
        link.href = url;
        link.download = "signed-document.pdf";

        document.body.appendChild(link);
        link.click();

        link.remove();
        window.URL.revokeObjectURL(url);
      }

    } catch (error) {
      console.error(error);
    }
  }
  const handleOpenPdf = (url) => {
    setOpenPdf(true)
    setSelectedPdf(url)
};
 
  const handleClosePdf = () => {
    setOpenPdf(false)
    setSelectedPdf(null)
  }
  const handleSignature = async (id) => {
    try {
      const response = await axios.patch(`/doc/signature/${docId}`, { "signature": signature })
      getAllDocumentsByUserId()
    } catch (error) {
      console.log(error)
    }
    handleClose()
  }
  const handleClickOpen = (id) => {
    setOpen(true);
    setDocId(id)
  }
  const handleClose = () => {
    setOpen(false);
  };
  const handleogout = () => {
    auth.logout();
    navigate("/")

  }
  const handleDocumentCount = async() => {
    const response = await axios.get(`/doc/documents_counts`);
    if(response?.status===200){
      setDocCount(response?.data);
    }
  }
  useEffect(() => {
    getAllDocumentsByUserId();
    handleDocumentCount();
  }, [])
  return (
    <div className='flex-1 m-2'>
      <div className=' flex justify-between'>
<Typography variant='h4'>{auth?.user?.name}</Typography>
 <Tooltip title="logout">
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleogout}

        >
          <LogoutRoundedIcon />
        </IconButton>
        </Tooltip>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Documents" value={docCount?.totalDocuments} />
        <StatCard title="Pending" value={docCount?.pending} />
        <StatCard title="Signed" value={docCount?.signed} />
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
            variant="contained" s
            tabIndex={-1}
            startIcon={<CloudUploadIcon />}

          >
            {loading ? "Uploading..." : "Upload Document"}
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
        <TableBody>
          {allDocs
            .map((row) => {
              return (
                <TableRow hover role="checkbox" tabIndex={-1} key={row._id}>
                  {/* {row?.title} */}
                  <TableCell key={row._id}>
                    {row?.title}
                  </TableCell>
                  <TableCell >
                    {row?.status}
                  </TableCell>
                   <TableCell >
                  <Card>
  <CardContent>
  
 <Tooltip
  title={row?.aiSummary}
  arrow
>
  <Typography
    sx={{
      cursor: "pointer",
    }}
  >
    {row?.aiSummary?.slice(0, 80)}
    {row?.aiSummary?.length > 80 &&
      "... Read More"}
  </Typography>
</Tooltip>
  </CardContent>
</Card></TableCell>
                  <SignDoc open={open} setSignature={setSignature} handleClose={handleClose} handleSignature={handleSignature} />
                  <PdfViewer open={openPdf} selectedPdf={selectedPdf} handleClose={handleClosePdf} />
                  <TableCell>
                    {row?.status == "Pending" ?
                      <Tooltip title="Sign Document">  <IconButton onClick={() => handleClickOpen(row?._id)}> <BorderColorOutlinedIcon /></IconButton></Tooltip> :
                      <Tooltip title="Download Document">   <IconButton onClick={() => handleDownloadDocument(row?._id)}><DownloadOutlinedIcon /></IconButton></Tooltip>}
<Tooltip title="View Document">
  <IconButton
    onClick={() =>
      handleOpenPdf(
        `${baseURL}/api/v1/doc/view/${row._id}`
      )
    }
  >
    <RemoveRedEyeOutlinedIcon />
  </IconButton>
</Tooltip>                  </TableCell>
                </TableRow>
              );
            })}
        </TableBody>
      </Table>
    </div>
  )
}
