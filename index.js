// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
// const { default: Stripe } = require("stripe");
// const app = express();
// const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
// // Middleware
// app.use(cors());
// app.use(express.json());


// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.w6vpek4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   },
// });

// async function run() {
//   try {
//     // await client.connect();

//     const db = client.db("snest"); // "snestDB"
//     const scholarshipsCollection = db.collection("scholarships");
//     const usersCollection = db.collection("users");
//     const applicationsCollection = db.collection('applications');
//     const reviewsCollection = db.collection("reviews");


//   const { ObjectId } = require("mongodb");

 



//    app.get("/dashboard-stats", async (req, res) => {
//   try {
//     const scholarshipsCount = await scholarshipsCollection.countDocuments();
//     const usersCount = await usersCollection.countDocuments();
//     const applicationsCount = await applicationsCollection.countDocuments();
//     const reviewsCount = await reviewsCollection.countDocuments();

//     // Recent 5 applications for table
//     const recentApplications = await applicationsCollection
//       .find({})
//       .sort({ createdAt: -1 })
//       .limit(5)
//       .toArray();

//     res.json({
//       scholarshipsCount,
//       usersCount,
//       applicationsCount,
//       reviewsCount,
//       recentApplications,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch stats" });
//   }
// });
















//  // POST /reviews
// app.post("/reviews", async (req, res) => {
//   try {
//     const { userEmail, scholarshipId, applicationId, rating, comment } = req.body;

//     if (!userEmail || !scholarshipId || !rating || !comment) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     // Check user exists and get profile image
//     const user = await usersCollection.findOne({ email: userEmail });
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Fetch scholarship to get names & category
//     const scholarship = await scholarshipsCollection.findOne({
//       _id: new ObjectId(scholarshipId),
//     });
//     if (!scholarship) {
//       return res.status(404).json({ message: "Scholarship not found" });
//     }

//     const newReview = {
//       userEmail,
//       reviewerImage: user.photoURL || "", // assuming photoURL in users collection
//       scholarshipId: new ObjectId(scholarshipId),
//       scholarshipName: scholarship.scholarshipName,
//       universityName: scholarship.universityName,
//       subjectCategory: scholarship.scholarshipCategory || "", // your subject category field
//       applicationId: applicationId ? new ObjectId(applicationId) : null,
//       rating,
//       comment,
//       createdAt: new Date(),
//     };

//     const result = await reviewsCollection.insertOne(newReview);

//     res.status(201).json({
//       message: "Review added successfully",
//       reviewId: result.insertedId,
//     });
//   } catch (error) {
//     console.error("Error inserting review:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });

// // GET /reviews - return all reviews (optionally filtered)
// app.get("/reviews", async (req, res) => {
//   try {
//     const { scholarshipId, userEmail } = req.query;
//     const query = {};

//     // Only apply filters if values are present
//     if (scholarshipId && scholarshipId.trim() !== "") {
//       query.scholarshipId = new ObjectId(scholarshipId);
//     }
//     if (userEmail && userEmail.trim() !== "") {
//       query.userEmail = userEmail;
//     }

//     const reviews = await reviewsCollection.find(query).toArray();
//     console.log("Moderator fetched reviews:", reviews.length); // Debug
//     res.json(reviews);
//   } catch (error) {
//     console.error("Error fetching reviews:", error);
//     res.status(500).json({ message: "Failed to fetch reviews" });
//   }
// });


// // DELETE /reviews/:id
// app.delete("/reviews/:id", async (req, res) => {
//   try {
//     const { id } = req.params;

//     const result = await reviewsCollection.deleteOne({ _id: new ObjectId(id) });

//     if (result.deletedCount === 0) {
//       return res.status(404).json({ message: "Review not found" });
//     }

//     res.json({ message: "Review deleted successfully" });
//   } catch (error) {
//     console.error("Error deleting review:", error);
//     res.status(500).json({ message: "Failed to delete review" });
//   }
// });











//   //  stripe
// // Stripe payment intent route
// app.post('/create-payment-intent', async (req, res) => {
//   const { amount } = req.body;

//   try {
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: Math.round(amount * 100), // Stripe takes amount in cents
//       currency: 'usd',
//       payment_method_types: ['card'],
//     });

//     res.send({
//       clientSecret: paymentIntent.client_secret,
//     });
//   } catch (error) {
//     console.error('Stripe error:', error);
//     res.status(500).send({ error: error.message });
//   }
// });

//     // top scholarships api

//     app.get("/all-scholarships", async (req, res) => {
//       const result = await scholarshipsCollection
//         .find({})
//         .sort({ applicationFees: 1, postDate: -1 })
//         .limit(6)
//         .toArray();

//       res.send(result);
//     });

//     //all-scholarship & search method api

//     app.get("/scholarships", async (req, res) => {
//       const search = req.query.search;
//       let query = {};

//       if (search) {
//         query = {
//           $or: [
//             { scholarshipName: { $regex: search, $options: "i" } },
//             { universityName: { $regex: search, $options: "i" } },
//             { degree: { $regex: search, $options: "i" } },
//           ],
//         };
//       }

//       const result = await scholarshipsCollection.find(query).toArray();
//       res.send(result);
//     });

//     //id motabeg versity dekhanor api

//     app.get(`/scholarships/:id`, async (req, res) => {
//       const id = req.params.id;

//       const result = await scholarshipsCollection.findOne({
//         _id: new ObjectId(id),
//       });
//       res.send(result);
//     });








//     app.patch('/scholarships/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updateData = req.body; // { scholarshipName, universityName, degree, applicationFees, ... }

//     const result = await scholarshipsCollection.updateOne(
//       { _id: new ObjectId(id) },
//       { $set: updateData }
//     );

//     if (result.matchedCount === 0) {
//       return res.status(404).json({ message: 'Scholarship not found' });
//     }

//     res.json({ message: 'Scholarship updated successfully' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Failed to update scholarship' });
//   }
// });




//    // server.js or index.js
// app.post("/scholarships", async (req, res) => {
//   try {
//     const newScholarship = req.body;  // data sent from AddScholarship.jsx
//     newScholarship.createdAt = new Date();

//     const result = await scholarshipsCollection.insertOne(newScholarship);

//     res.status(201).send({
//       success: true,
//       message: "Scholarship added successfully!",
//       insertedId: result.insertedId,
//     });
//   } catch (error) {
//     res.status(500).send({ success: false, message: "Failed to add scholarship" });
//   }
// });














    
//     // ✅ POST application
//     app.post("/applications", async (req, res) => {
//       try {
//         const application = req.body;

//         // Default fields
//         application.status = "pending";
//         application.createdAt = new Date();

//         // Fetch scholarship details (to save them in application for moderator)
//         if (application.scholarshipId) {
//           const scholarship = await scholarshipsCollection.findOne({
//             _id: new ObjectId(application.scholarshipId),
//           });

//           if (scholarship) {
//             application.scholarshipDetails = {
//               scholarshipName: scholarship.scholarshipName,
//               universityName: scholarship.universityName,
//               degree: scholarship.degree,
//               category: scholarship.scholarshipCategory,
//             };
//           }
//         }

//         const result = await applicationsCollection.insertOne(application);
//         res.status(201).json({ message: "Application submitted successfully", insertedId: result.insertedId });
//       } catch (err) {
//         console.error("Error inserting application:", err);
//         res.status(500).json({ message: "Failed to submit application" });
//       }
//     });

//     // ✅ GET applications (All for moderator OR by email for user)
//     app.get("/applications", async (req, res) => {
//       try {
//         const email = req.query.email;
//         let filter = {};
//         if (email) filter.userEmail = email;

//         const result = await applicationsCollection.find(filter).toArray();
//         res.json(result);
//       } catch (err) {
//         console.error("Error fetching applications:", err);
//         res.status(500).json({ message: "Internal Server Error" });
//       }
//     });

//     // ✅ GET single application
//     app.get("/applications/:id", async (req, res) => {
//       try {
//         const id = req.params.id;
//         const appData = await applicationsCollection.findOne({ _id: new ObjectId(id) });
//         if (!appData) return res.status(404).json({ message: "Application not found" });
//         res.json(appData);
//       } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Error fetching application" });
//       }
//     });

//     // ✅ PATCH application status (approve/reject/cancel)
//     app.patch("/applications/:id/status", async (req, res) => {
//       try {
//         const { id } = req.params;
//         const { status } = req.body;

//         const result = await applicationsCollection.updateOne(
//           { _id: new ObjectId(id) },
//           { $set: { status: status, updatedAt: new Date() } }
//         );

//         if (result.matchedCount === 0) return res.status(404).json({ message: "Application not found" });
//         res.json({ message: "Status updated successfully" });
//       } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Failed to update status" });
//       }
//     });

//     // ✅ PATCH application feedback
//     app.patch("/applications/:id/feedback", async (req, res) => {
//       try {
//         const { id } = req.params;
//         const { feedback } = req.body;

//         const result = await applicationsCollection.updateOne(
//           { _id: new ObjectId(id) },
//           { $set: { feedback: feedback, feedbackDate: new Date() } }
//         );

//         if (result.matchedCount === 0) return res.status(404).json({ message: "Application not found" });
//         res.json({ message: "Feedback added successfully" });
//       } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Failed to add feedback" });
//       }
//     });

//     // ✅ DELETE application
//     app.delete("/applications/:id", async (req, res) => {
//       try {
//         const { id } = req.params;
//         const result = await applicationsCollection.deleteOne({ _id: new ObjectId(id) });
//         if (result.deletedCount === 0) return res.status(404).json({ message: "Application not found" });
//         res.json({ message: "Application deleted successfully" });
//       } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Failed to delete application" });
//       }
//     });

// // for feedback 

//     app.patch("/applications/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status, feedback } = req.body;

//     if (!status && !feedback) {
//       return res.status(400).json({ message: "Nothing to update" });
//     }

//     const updateFields = {};
//     if (status) updateFields.status = status;
//     if (feedback) updateFields.feedback = feedback;
//     updateFields.updatedAt = new Date();

//     const result = await applicationsCollection.updateOne(
//       { _id: new ObjectId(id) },
//       { $set: updateFields }
//     );

//     if (result.matchedCount === 0) {
//       return res.status(404).json({ message: "Application not found" });
//     }

//     res.json({ message: "Application updated successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to update application" });
//   }
// });






















//     //  users info api
// app.post("/users", async (req, res) => {
//   try {
//     const user = req.body;

//     // ✅ Set default role if not provided
//     if (!user.role) {
//       user.role = "user";
//     }

//     const existingUser = await usersCollection.findOne({ email: user.email });
//     if (existingUser) {
//       return res.status(409).json({ message: "User already exists" });
//     }

//     const result = await usersCollection.insertOne(user);
//     res.status(201).json({
//       message: "User added successfully",
//       insertedId: result.insertedId,
//     });
//   } catch (error) {
//     console.error("Error adding user:", error);
//     res.status(500).json({ message: "Failed to add user" });
//   }
// });



//     // Get single user by email
// app.get("/users/:email", async (req, res) => {
//   const email = req.params.email;

//   try {
//     const user = await usersCollection.findOne({ email: email });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.json(user);
//   } catch (error) {
//     console.error("Error fetching user:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// });


// // Fetch all users
// app.get("/users", async (req, res) => {
//   try {
//     const users = await usersCollection.find().toArray();
//     res.status(200).json(users);
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     res.status(500).json({ message: "Failed to fetch users" });
//   }
// });


// // Delete a user
// app.delete("/users/:id", async (req, res) => {
//   try {
//     const { id } = req.params;

//     const result = await usersCollection.deleteOne({ _id: new ObjectId(id) });

//     if (result.deletedCount === 0) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.json({ message: "User deleted successfully" });
//   } catch (error) {
//     console.error("Error deleting user:", error);
//     res.status(500).json({ message: "Failed to delete user" });
//   }
// });



// // Update user role
// app.patch("/users/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { role } = req.body;

//     if (!role) {
//       return res.status(400).json({ message: "Role is required" });
//     }

//     const result = await usersCollection.updateOne(
//       { _id: new ObjectId(id) },
//       { $set: { role: role, updatedAt: new Date() } }
//     );

//     if (result.matchedCount === 0) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.json({ message: "User role updated successfully" });
//   } catch (error) {
//     console.error("Error updating user role:", error);
//     res.status(500).json({ message: "Failed to update user role" });
//   }
// });







//     // await client.db("admin").command({ ping: 1 });
//     console.log(
//       "Pinged your deployment. You successfully connected to MongoDB!"
//     );
//   } finally {
//     // Ensures that the client will close when you finish/error
//     // await client.close();
//   }
// }
// run().catch(console.dir);

// // Simple test route
// app.get("/", (req, res) => {
//   res.send("Scholarship Management Backend is running");
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));





















require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const Stripe = require("stripe");
const admin = require("./firebaseAdmin"); // <-- import your firebaseAdmin.js here
const app = express();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Middleware
app.use(cors());
app.use(express.json());

// Firebase token verification middleware
async function verifyFirebaseToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const idToken = authHeader.split("Bearer ")[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    req.user = decodedToken; // uid, email, etc.
    next();
  } catch (error) {
    console.error("Token verification failed:", error);
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
}

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.w6vpek4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // await client.connect();

    const db = client.db("snest"); // "snestDB"
    const scholarshipsCollection = db.collection("scholarships");
    const usersCollection = db.collection("users");
    const applicationsCollection = db.collection("applications");
    const reviewsCollection = db.collection("reviews");

    // Dashboard stats
    app.get("/dashboard-stats", async (req, res) => {
      try {
        const scholarshipsCount = await scholarshipsCollection.countDocuments();
        const usersCount = await usersCollection.countDocuments();
        const applicationsCount = await applicationsCollection.countDocuments();
        const reviewsCount = await reviewsCollection.countDocuments();

        const recentApplications = await applicationsCollection
          .find({})
          .sort({ createdAt: -1 })
          .limit(5)
          .toArray();

        res.json({
          scholarshipsCount,
          usersCount,
          applicationsCount,
          reviewsCount,
          recentApplications,
        });
      } catch (error) {
        res.status(500).json({ message: "Failed to fetch stats" });
      }
    });

    // ----------- Protected Routes -----------

    // POST /reviews - requires auth
    app.post("/reviews", verifyFirebaseToken, async (req, res) => {
      try {
        const { userEmail, scholarshipId, applicationId, rating, comment } = req.body;

        if (!userEmail || !scholarshipId || !rating || !comment) {
          return res.status(400).json({ message: "Missing required fields" });
        }

        // Optional: Verify the userEmail matches the token's email for extra security
        if (userEmail !== req.user.email) {
          return res.status(403).json({ message: "Email does not match token" });
        }

        const user = await usersCollection.findOne({ email: userEmail });
        if (!user) return res.status(404).json({ message: "User not found" });

        const scholarship = await scholarshipsCollection.findOne({
          _id: new ObjectId(scholarshipId),
        });
        if (!scholarship) return res.status(404).json({ message: "Scholarship not found" });

        const newReview = {
          userEmail,
          reviewerImage: user.photoURL || "",
          scholarshipId: new ObjectId(scholarshipId),
          scholarshipName: scholarship.scholarshipName,
          universityName: scholarship.universityName,
          subjectCategory: scholarship.scholarshipCategory || "",
          applicationId: applicationId ? new ObjectId(applicationId) : null,
          rating,
          comment,
          createdAt: new Date(),
        };

        const result = await reviewsCollection.insertOne(newReview);
        res.status(201).json({
          message: "Review added successfully",
          reviewId: result.insertedId,
        });
      } catch (error) {
        console.error("Error inserting review:", error);
        res.status(500).json({ message: "Internal server error" });
      }
    });


app.get('/reviews', async (req, res) => {
  const { scholarshipId, userEmail } = req.query;

  try {
    let query = {};

    if (userEmail) {
      query.userEmail = userEmail;
    } else if (scholarshipId) {
      query.scholarshipId = new ObjectId(scholarshipId);
    }
    // If neither userEmail nor scholarshipId provided, query remains empty, so all reviews are returned

    const reviews = await reviewsCollection.find(query).toArray();
    res.json(reviews);
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// Update a review by ID
app.put("/reviews/:id", verifyFirebaseToken, async (req, res) => {
  try {
    const reviewId = req.params.id;
    const { rating, comment } = req.body;

    const result = await reviewsCollection.updateOne(
      { _id: new ObjectId(reviewId) },
      {
        $set: {
          rating,
          comment,
          updatedAt: new Date(),
        },
      }
    );

    if (result.modifiedCount > 0) {
      res.status(200).json({ message: "Review updated successfully" });
    } else {
      res.status(404).json({ message: "Review not found or not updated" });
    }
  } catch (error) {
    console.error("Error updating review:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// Delete a review by ID
app.delete("/reviews/:id", verifyFirebaseToken, async (req, res) => {
  try {
    const reviewId = req.params.id;

    const result = await reviewsCollection.deleteOne({
      _id: new ObjectId(reviewId),
    });

    if (result.deletedCount > 0) {
      res.status(200).json({ message: "Review deleted successfully" });
    } else {
      res.status(404).json({ message: "Review not found" });
    }
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

    // top scholarships api

    app.get("/all-scholarships", async (req, res) => {
      const result = await scholarshipsCollection
        .find({})
        .sort({ applicationFees: 1, postDate: -1 })
        .limit(6)
        .toArray();

      res.send(result);
    });

    //all-scholarship & search method api

    app.get("/scholarships", async (req, res) => {
      const search = req.query.search;
      let query = {};

      if (search) {
        query = {
          $or: [
            { scholarshipName: { $regex: search, $options: "i" } },
            { universityName: { $regex: search, $options: "i" } },
            { degree: { $regex: search, $options: "i" } },
          ],
        };
      }

      const result = await scholarshipsCollection.find(query).toArray();
      res.send(result);
    });

    //id motabeg versity dekhanor api

    app.get(`/scholarships/:id`, async (req, res) => {
      const id = req.params.id;

      const result = await scholarshipsCollection.findOne({
        _id: new ObjectId(id),
      });
      res.send(result);
    });



   // server.js or index.js
app.post("/scholarships", async (req, res) => {
  try {
    const newScholarship = req.body;  // data sent from AddScholarship.jsx
    newScholarship.createdAt = new Date();

    const result = await scholarshipsCollection.insertOne(newScholarship);

    res.status(201).send({
      success: true,
      message: "Scholarship added successfully!",
      insertedId: result.insertedId,
    });
  } catch (error) {
    res.status(500).send({ success: false, message: "Failed to add scholarship" });
  }
});







    // POST /applications - requires auth
    app.post("/applications", verifyFirebaseToken, async (req, res) => {
      try {
        const application = req.body;

        // Optional: verify application.userEmail matches token email
        if (application.userEmail !== req.user.email) {
          return res.status(403).json({ message: "Email does not match token" });
        }

        application.status = "pending";
        application.createdAt = new Date();

        if (application.scholarshipId) {
          const scholarship = await scholarshipsCollection.findOne({
            _id: new ObjectId(application.scholarshipId),
          });

          if (scholarship) {
            application.scholarshipDetails = {
              scholarshipName: scholarship.scholarshipName,
              universityName: scholarship.universityName,
              degree: scholarship.degree,
              category: scholarship.scholarshipCategory,
            };
          }
        }

        const result = await applicationsCollection.insertOne(application);
        res.status(201).json({ message: "Application submitted successfully", insertedId: result.insertedId });
      } catch (err) {
        console.error("Error inserting application:", err);
        res.status(500).json({ message: "Failed to submit application" });
      }
    });

    // PATCH application status - requires auth
    app.patch("/applications/:id/status", verifyFirebaseToken, async (req, res) => {
      try {
        const { id } = req.params;
        const { status } = req.body;

        const result = await applicationsCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: { status: status, updatedAt: new Date() } }
        );

        if (result.matchedCount === 0) return res.status(404).json({ message: "Application not found" });
        res.json({ message: "Status updated successfully" });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to update status" });
      }
    });

    // PATCH application feedback - requires auth
    app.patch("/applications/:id/feedback", verifyFirebaseToken, async (req, res) => {
      try {
        const { id } = req.params;
        const { feedback } = req.body;

        const result = await applicationsCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: { feedback: feedback, feedbackDate: new Date() } }
        );

        if (result.matchedCount === 0) return res.status(404).json({ message: "Application not found" });
        res.json({ message: "Feedback added successfully" });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to add feedback" });
      }
    });

    // PATCH application general update - requires auth
    app.patch("/applications/:id", verifyFirebaseToken, async (req, res) => {
      try {
        const { id } = req.params;
        const { status, feedback } = req.body;

        if (!status && !feedback) {
          return res.status(400).json({ message: "Nothing to update" });
        }

        const updateFields = {};
        if (status) updateFields.status = status;
        if (feedback) updateFields.feedback = feedback;
        updateFields.updatedAt = new Date();

        const result = await applicationsCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: updateFields }
        );

        if (result.matchedCount === 0) {
          return res.status(404).json({ message: "Application not found" });
        }

        res.json({ message: "Application updated successfully" });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to update application" });
      }
    });

    // DELETE application - requires auth
    app.delete("/applications/:id", verifyFirebaseToken, async (req, res) => {
      try {
        const { id } = req.params;
        const result = await applicationsCollection.deleteOne({ _id: new ObjectId(id) });
        if (result.deletedCount === 0) return res.status(404).json({ message: "Application not found" });
        res.json({ message: "Application deleted successfully" });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to delete application" });
      }
    });

// get application

    app.get("/applications", async (req, res) => {
  try {
    const email = req.query.email;
    if (!email) {
      return res.status(400).send({ message: "Email query required" });
    }

    const apps = await applicationsCollection
      .find({ userEmail: email })
      .toArray();

    if (!apps.length) {
      return res.status(200).send([]); // ✅ Return empty array, not 404
    }

    res.send(apps);
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).send({ message: "Server error" });
  }
});









    








  




    // stripe payment route
    app.post("/create-payment-intent", async (req, res) => {
      const { amount } = req.body;

      try {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(amount * 100),
          currency: "usd",
          payment_method_types: ["card"],
        });

        res.send({
          clientSecret: paymentIntent.client_secret,
        });
      } catch (error) {
        console.error("Stripe error:", error);
        res.status(500).send({ error: error.message });
      }
    });

    // Scholarships routes (GET all, search, get by id, patch, post)
    app.get("/all-scholarships", async (req, res) => {
      const result = await scholarshipsCollection
        .find({})
        .sort({ applicationFees: 1, postDate: -1 })
        .limit(6)
        .toArray();

      res.send(result);
    });

    app.get("/scholarships", async (req, res) => {
      const search = req.query.search;
      let query = {};

      if (search) {
        query = {
          $or: [
            { scholarshipName: { $regex: search, $options: "i" } },
            { universityName: { $regex: search, $options: "i" } },
            { degree: { $regex: search, $options: "i" } },
          ],
        };
      }

      const result = await scholarshipsCollection.find(query).toArray();
      res.send(result);
    });
    

    app.get("/scholarships/:id", async (req, res) => {
  const id = req.params.id;

  let query;
  if (ObjectId.isValid(id)) {
    query = {
      $or: [
        { _id: new ObjectId(id) },
        { _id: id } // fallback if stored as string
      ]
    };
  } else {
    query = { _id: id };
  }

  const result = await scholarshipsCollection.findOne(query);
  res.send(result);
});





    app.patch("/scholarships/:id", async (req, res) => {
      try {
        const { id } = req.params;
        const updateData = req.body;

        const result = await scholarshipsCollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: updateData }
        );

        if (result.matchedCount === 0) {
          return res.status(404).json({ message: "Scholarship not found" });
        }

        res.json({ message: "Scholarship updated successfully" });
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update scholarship" });
      }
    });

    app.post("/scholarships", async (req, res) => {
      try {
        const newScholarship = req.body;
        newScholarship.createdAt = new Date();

        const result = await scholarshipsCollection.insertOne(newScholarship);

        res.status(201).send({
          success: true,
          message: "Scholarship added successfully!",
          insertedId: result.insertedId,
        });
      } catch (error) {
        res.status(500).send({ success: false, message: "Failed to add scholarship" });
      }
    });

    app.delete("/scholarships/:id", verifyFirebaseToken, async (req, res) => {
  const { id } = req.params;
  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid scholarship ID" });
  }

  try {
    const result = await scholarshipsCollection.deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Scholarship not found" });
    }
    res.json({ message: "Scholarship deleted successfully" });
  } catch (error) {
    console.error("Error deleting scholarship:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});





    // Users routes (public)
   






    

// Add new user
app.post("/users", async (req, res) => {
  try {
    const user = req.body;

    if (!user.role) {
      user.role = "user";
    }

    const existingUser = await usersCollection.findOne({ email: user.email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const result = await usersCollection.insertOne(user);
    res.status(201).json({
      message: "User added successfully",
      insertedId: result.insertedId,
    });
  } catch (error) {
    console.error("Error adding user:", error);
    res.status(500).json({ message: "Failed to add user" });
  }
});

// Get all users (no query param required)
app.get("/users", async (req, res) => {
  try {
    const users = await usersCollection.find().toArray();
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching all users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get user by email (using path param)
app.get("/users/:email", async (req, res) => {
  const email = req.params.email;

  try {
    const user = await usersCollection.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Delete user by ID
app.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await usersCollection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Failed to delete user" });
  }
});

// Update user role by ID
app.patch("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({ message: "Role is required" });
    }

    const result = await usersCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { role: role, updatedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User role updated successfully" });
  } catch (error) {
    console.error("Error updating user role:", error);
    res.status(500).json({ message: "Failed to update user role" });
  }
});














    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // await client.close();
  }
}

run().catch(console.dir);

// Simple test route
app.get("/", (req, res) => {
  res.send("Scholarship Management Backend is running");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
