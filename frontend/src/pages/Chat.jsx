import { useState } from "react";
import axios from "axios";

export default function Chat() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);


  const askAI = async () => {

    if (question.trim() === "") {

      return;

    }

    setLoading(true);

    try {

      const res = await axios.post(

        "http://127.0.0.1:8000/api/chat",

        {

          question: question

        }

      );

      setMessages([

        ...messages,

        {

          question: question,

          answer: res.data.answer,

          source: res.data.source

        }

      ]);

      setQuestion("");

    }

    catch (err) {

      console.log(err);

      setMessages([

        ...messages,

        {

          question: question,

          answer: "Error connecting to AI",

          source: ""

        }

      ]);

    }

    setLoading(false);

  };


  const clearChat = () => {

    setMessages([]);

    setQuestion("");

  };


  const copyAnswer = (text) => {

    navigator.clipboard.writeText(text);

    alert("Copied!");

  };


  return (

    <div

      style={{

        padding: "40px",

        background: "#0f172a",

        minHeight: "100vh",

        color: "white",

        textAlign: "center"

      }}

    >

      <h1>

        PlantMind AI Chat

      </h1>

      <br />

      <input

        style={{

          width: "700px",

          padding: "18px",

          fontSize: "18px",

          borderRadius: "10px",

          border: "none"

        }}

        value={question}

        onChange={(e) =>

          setQuestion(

            e.target.value

          )

        }

        onKeyDown={(e)=>{

          if(e.key==="Enter"){

            askAI();

          }

        }}

        placeholder="Ask about uploaded documents"

      />

      <br />

      <br />

      <button

        onClick={askAI}

        style={{

          padding: "12px 25px",

          fontSize: "16px",

          cursor: "pointer",

          borderRadius: "10px",

          border: "none",

          marginRight:"15px"

        }}

      >

        {

          loading

          ?

          "Thinking..."

          :

          "Ask AI"

        }

      </button>


      <button

        onClick={clearChat}

        style={{

          padding: "12px 25px",

          fontSize: "16px",

          cursor: "pointer",

          borderRadius: "10px",

          border: "none"

        }}

      >

        Clear Chat

      </button>


      <br />

      <br />

      {

        messages.map(

          (msg, index) => (

            <div

              key={index}

              style={{

                width: "850px",

                margin: "25px auto",

                background: "#1e293b",

                padding: "30px",

                borderRadius: "15px",

                textAlign: "left"

              }}

            >

              <p

                style={{

                  color: "#38bdf8",

                  fontWeight: "bold",

                  fontSize:"18px"

                }}

              >

                You

              </p>

              <p>

                {msg.question}

              </p>

              <br />

              <p

                style={{

                  color: "#4ade80",

                  fontWeight: "bold",

                  fontSize:"18px"

                }}

              >

                PlantMind AI

              </p>

              <p

                style={{

                  whiteSpace: "pre-wrap",

                  lineHeight: "1.8",

                  fontSize:"18px"

                }}

              >

                {msg.answer}

              </p>

              <br />

              {

                msg.source &&

                <p

                  style={{

                    color: "#94a3b8",

                    fontSize: "14px"

                  }}

                >

                  Source:

                  {" "}

                  {msg.source}

                </p>

              }


              <br />


              <button

                onClick={()=>

                  copyAnswer(

                    msg.answer

                  )

                }

                style={{

                  padding:"10px 20px",

                  border:"none",

                  borderRadius:"8px",

                  cursor:"pointer"

                }}

              >

                📋 Copy Answer

              </button>


            </div>

          )

        )

      }

    </div>

  );

}