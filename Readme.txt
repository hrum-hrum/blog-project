docker run -d --name mongo-db-net --network mongo-network -p 27017:27017 -v c:\Projects\db\mongo_data:/data/db -e MONGO_INITDB_DATABASE=testdb -e MONGO_INITDB_ROOT_USERNAME=user -e MONGO_INITDB_ROOT_PASSWORD=pwd mongo:latest


DB_CONNECTION_STRING=mongodb://user:pwd@mongo-db-net:27017/blog?authSource=admin
docker build -t blog-app .


docker network create mongo-net


docker run --network mongo-net -p 80:3002 -d blog-app 