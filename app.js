import express from "express";
import empRoutes from "#api/employeeApi";

const app = express();



// Body parser
app.use(express.json());

// Log
app.use((req, res, next)=>{
  console.log(req.method, req.originalUrl);
  next();
  
})
// Index
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// All Employee routes
app.use("/employees", empRoutes);


//Error handling
app.use((err, req, res, next)=> {
  console.log(err);
  res.status(500).send("Error encountered. Please check the request!");
  
})


export default app;