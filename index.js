
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

// middleware  lsarMscCrbZn4iZe

app.use(cors());
app.use(express.json())

// database

const uri = "mongodb+srv://smartDB:lsarMscCrbZn4iZe@cluster0.kc2s7sf.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    
    await client.connect();

    const database = client.db('smart_db')
    const productsCollection = database.collection('products')

    app.post('/products', async(req,res)=>{
       const newProduct = req.body;
       const result = await productsCollection.insertOne(newProduct);
       res.send(result);
    })

    app.delete('/products/:id', async(req,res)=>{
        const id = req.params.id;
        const query ={_id : new ObjectId(id)};
        const result = await productsCollection.deleteOne(query);
        res.send(result)

    })
   
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
   
  }
}
run().catch(console.dir);


app.get('/',(req,res)=>{
    res.send('Server is runnning successfully')
})

app.listen(port,()=>{
    console.log("server is running at port number :",port)
})