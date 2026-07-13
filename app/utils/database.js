import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState) {
    console.log("Already MongoDB Connected");
    return;
  }

  mongoose
    .connect(
      "mongodb+srv://sinhadeepak619_db_user:O3BoAVcf8PIkzVjH@cluster0.ik4xhh8.mongodb.net/",
      {
        dbName: "Next_JS_Ecommerce_App",
      },
    )
    .then(() => console.log("Database Connected...!!!"))
    .catch((e) => console.log(e.message));
};

export default connectDB;
