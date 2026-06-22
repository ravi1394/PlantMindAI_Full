from fastapi import APIRouter,UploadFile

import pdfplumber

from services.store import documents

import services.store as store

from services.rag import create_vector_store


router=APIRouter()


@router.post("/upload")

async def upload(file:UploadFile):

    text=""

    if file.filename.endswith(".pdf"):

        with pdfplumber.open(file.file) as pdf:

            for page in pdf.pages:

                t=page.extract_text()

                if t:

                    text+=t+"\n"
                    
                    
            print("Characters :", len(text))
            print(text[:500])
            
        documents.append({

        "filename":file.filename,

        "text":text

    })
        
    all_text=""

    for doc in documents:
        
        all_text += doc["text"]
        
        all_text += "\n"
        
    
    
    store.vector_store = create_vector_store(
        
        all_text
        
    )
    
    if store.vector_store:
        
        print("Vector Store Updated")
        
    else:
        
        print("Vector Store Creation Failed")
    
    print(documents)

    return {

        "filename":file.filename,

        "characters":len(text),

        "message":"Document processed successfully"

    }