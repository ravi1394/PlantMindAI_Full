from fastapi import APIRouter

from pydantic import BaseModel

import services.store as store

from services.store import documents

from services.rag import search

from services.llm import llm


router=APIRouter()


class Query(BaseModel):

    question:str



@router.post("/chat")

async def chat(query:Query):

    if len(documents)==0:

        return {

            "answer":"No document uploaded"

        }


    if store.vector_store is None:

        return {

            "answer":"Vector Store not initialized"

        }


    context=search(

        store.vector_store,

        query.question

    )


    prompt=f"""

You are PlantMind AI.

Answer ONLY from the provided context.

If the answer is not present,

say:

I could not find that information.


Context:

{context}


Question:

{query.question}


Answer:

"""


    answer=llm.invoke(prompt)


    if hasattr(answer,"content"):

        answer=answer.content


    return {

        "answer":answer,

        "source":"Relevant Uploaded Documents"

    }