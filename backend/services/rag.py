from langchain_text_splitters import RecursiveCharacterTextSplitter

from langchain_community.vectorstores import FAISS

from langchain_community.embeddings import HuggingFaceEmbeddings


embedding_model = HuggingFaceEmbeddings(

    model_name="sentence-transformers/all-MiniLM-L6-v2"

)


def create_vector_store(text):

    if not text.strip():

        print("No text found")

        return None


    splitter = RecursiveCharacterTextSplitter(

        chunk_size=500,

        chunk_overlap=50

    )


    chunks = splitter.split_text(text)


    print("Chunks Created:", len(chunks))


    if len(chunks)==0:

        return None


    db = FAISS.from_texts(

        chunks,

        embedding_model

    )


    return db


def search(db,question):

    docs=db.similarity_search(

        question,

        k=3

    )

    context=""

    for doc in docs:

        context += doc.page_content

        context += "\n\n"

    return context