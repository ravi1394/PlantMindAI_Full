import { useState } from "react";
import axios from "axios";

export default function Upload() {

  const [file, setFile] = useState(null);

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const uploadFile = async () => {

    if (!file) {

      alert("Please select a file");

      return;

    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      const res = await axios.post(

        "http://127.0.0.1:8000/api/upload",

        formData,

        {

          headers: {

            "Content-Type": "multipart/form-data"

          }

        }

      );

      console.log(res.data);

      alert("Uploaded Successfully!");

      setUploadedFiles([

        ...uploadedFiles,

        res.data.filename

      ]);

      setFile(null);

    }

    catch (error) {

      console.log(error);

      alert(

        error.response?.data?.detail ||

        "Upload Failed"

      );

    }

  };

  return (

    <div

      style={{

        padding: "50px",

        textAlign: "center",

        background: "#0f172a",

        minHeight: "100vh",

        color: "white"

      }}

    >

      <h1>

        Upload Documents

      </h1>

      <br />

      <input

        type="file"

        accept=".pdf"

        onChange={(e) =>

          setFile(e.target.files[0])

        }

      />

      <br />

      <br />

      <button

        onClick={uploadFile}

        style={{

          padding: "10px 25px",

          cursor: "pointer"

        }}

      >

        Upload

      </button>

      <br />

      <br />

      <h3>

        Uploaded Files

      </h3>

      {

        uploadedFiles.map(

          (item,index)=>(

            <div key={index}>

              ✅ {item}

            </div>

          )

        )

      }

    </div>

  );

}