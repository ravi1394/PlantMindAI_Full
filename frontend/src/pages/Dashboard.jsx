import { Link } from "react-router-dom";

export default function Dashboard() {

  return (

    <div

      style={{

        minHeight: "100vh",

        background: "#0f172a",

        color: "white",

        textAlign: "center",

        padding: "40px"

      }}

    >

      {/* Title */}

      <h1

        style={{

          fontSize: "72px",

          fontWeight: "700",

          marginTop:"20px",

          marginBottom: "0px",

          lineHeight:"1.1"

        }}

      >

        Dashboard

      </h1>


      <p

        style={{

          fontSize: "20px",

          color: "#cbd5e1",

          marginTop:"10px",

          marginBottom: "60px"

        }}

      >

        PlantMind AI Dashboard

      </p>



      {/* Cards */}


      <div

        style={{

          display: "flex",

          justifyContent: "center",

          flexWrap: "wrap",

          gap: "30px"

        }}

      >


        {/* Uploaded Files */}


        <div

          style={{

            width: "220px",

            background: "#1e293b",

            borderRadius: "20px",

            padding: "25px"

          }}

        >

          <h2

            style={{

              fontSize: "28px"

            }}

          >

            📄 Uploaded Files

          </h2>


          <h1

            style={{

              fontSize: "60px",

              marginTop: "35px"

            }}

          >

            2

          </h1>

        </div>




        {/* AI Model */}



        <div

          style={{

            width: "250px",

            background: "#1e293b",

            borderRadius: "20px",

            padding: "30px"

          }}

        >

          <h2

            style={{

              fontSize: "28px"

            }}

          >

            🤖 AI Model

          </h2>


          <h1

            style={{

              fontSize: "52px",

              marginTop: "50px"

            }}

          >

            Llama3

          </h1>

        </div>





        {/* Vector Store */}



        <div

          style={{

            width: "250px",

            background: "#1e293b",

            borderRadius: "20px",

            padding: "30px"

          }}

        >

          <h2

            style={{

              fontSize: "28px"

            }}

          >

            📚 Vector Store

          </h2>


          <h1

            style={{

              fontSize: "42px",

              marginTop: "45px",

              color: "#4ade80"

            }}

          >

            ACTIVE

          </h1>


          <div

            style={{

              fontSize: "50px"

            }}

          >

            ✅

          </div>

        </div>





        {/* Total Chats */}



        <div

          style={{

            width: "250px",

            background: "#1e293b",

            borderRadius: "20px",

            padding: "30px"

          }}

        >

          <h2

            style={{

              fontSize: "28px"

            }}

          >

            💬 Total Chats

          </h2>


          <h1

            style={{

              fontSize: "60px",

              marginTop: "35px"

            }}

          >

            5

          </h1>

        </div>


      </div>




      {/* Buttons */}



      <div

        style={{

          marginTop: "50px"

        }}

      >


        <Link to="/upload">

          <button

            style={{

              padding: "15px 30px",

              background: "#2563eb",

              color: "white",

              border: "none",

              borderRadius: "12px",

              fontSize: "18px",

              fontWeight: "600",

              cursor: "pointer",

              marginRight: "25px"

            }}

          >

            Upload Documents

          </button>

        </Link>




        <Link to="/chat">

          <button

            style={{

              padding: "15px 30px",

              background: "#2563eb",

              color: "white",

              border: "none",

              borderRadius: "12px",

              fontSize: "18px",

              fontWeight: "600",

              cursor: "pointer"

            }}

          >

            Open AI Chat

          </button>

        </Link>


      </div>





      {/* Recent Uploads */}




      <div

        style={{

          marginTop: "70px"

        }}

      >

        <h2>

          Recent Uploaded Files

        </h2>



        <div

          style={{

            width: "450px",

            background: "#1e293b",

            margin: "25px auto",

            padding: "25px",

            borderRadius: "20px",

            fontSize: "18px",

            lineHeight: "2"

          }}

        >

          <div>

            ✅ updated_june_(5).pdf

          </div>


          <div>

            ✅ Cover Letter.pdf

          </div>

        </div>

      </div>






      {/* Features */}





      <div

        style={{

          marginTop: "70px"

        }}

      >

        <h2>

          PlantMind AI Features

        </h2>



        <div

          style={{

            width: "600px",

            background: "#1e293b",

            margin: "25px auto",

            padding: "35px",

            borderRadius: "20px",

            textAlign: "left",

            fontSize: "22px",

            lineHeight: "2"

          }}

        >

          ✓ Multi PDF Upload

          <br />

          ✓ AI Document Chat

          <br />

          ✓ FAISS Vector Search

          <br />

          ✓ Ollama Llama3

          <br />

          ✓ Chat History

          <br />

          ✓ Local AI Inference

        </div>

      </div>


    </div>

  );

}