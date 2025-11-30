import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { supabase } from './supabaseClient.js'; // Import from correct file

dotenv.config();

const app = express();
const PORT = process.env.PORT || 28765;

app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Backend is running!' });
});

// Test Supabase connection
app.get('/test-db', async (req, res) => {
    try {
        const { data, error } = await supabase.from('your_table').select('*').limit(1);
        if (error) throw error;
        res.json({ message: 'Database connected!', data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
const server=
app.listen(PORT, () => {
  const actualport =server.address().port;
    console.log('Server running on PORT  ${actualPort}');
});

// SUPABASE SETUP 


// 1️⃣ Get Questions
app.get('/api/getQuestions', async (req, res) =>  {
  try {
  const { data, error } = await supabase
  .from("quiz_questions")
  .select("*");

  if (error){ 
    return res.status(400).json({error:
      error.message});
  }
  res.json(data);
} catch (error) {
  res.status(500).json({ error: "server error"});
}
});

// 2️⃣ Save Score
app.post("/saveScore", async (req, res) => {
  const { name, email, score } = req.body;
  const { error } = await supabase.from("scores").insert([{ name, email, score }]);

  if (error) return res.status(400).json(error);
  res.json({ message: "Score saved successfully!" });
});

// 3️⃣ Register User
app.post("/registerUser", async (req, res) => {
  const { name, email } = req.body;
  const { error } = await supabase.from("users").insert([{ name, email }]);

  if (error) return res.status(400).json(error);
  res.json({ message: "User registered!" });
});

// ROOT
app.get("/", (req, res) => {
  res.send("Backend running successfully!");
});

// START
app.listen(28675, () => console.log("Server running on PORT 28675"));