from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.chat import router as chat_router
from routes.upload import router as upload_router

app = FastAPI(title="PlantMind AI")


# CORS

app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:5173",

        "http://127.0.0.1:5173"

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)
app.include_router(

    chat_router,

    prefix="/api"

)

app.include_router(

    upload_router,

    prefix="/api"

)


@app.get("/")
def root():

    return {

        "status":"ok",

        "app":"PlantMind AI"

    }