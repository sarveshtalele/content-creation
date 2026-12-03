# How a RAG app on AWS answers a question

A RAG app (retrieval-augmented generation) on AWS answers from your own documents. A user types a question into the web app. The request goes through Amazon API Gateway, which handles auth and rate limits.
The retriever embeds the question and searches OpenSearch, the vector index, to find passages. The vector index points back to Amazon S3, the document store that holds the original files.
The retriever sends the top passages to Claude on Bedrock, the language model, which writes the answer and cites the passages. The answer streams back to the web app.
