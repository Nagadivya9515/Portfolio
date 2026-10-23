
import express from "express";
import mongoose from "mongoose";

const app = express()

mongoose.connect("mongodb+srv://ynagadivya36_db_user:Naga5678@cluster0.i1v24ex.mongodb.net/")
.then(() => console.log("Connected"))
.catch(()=> console.log("cannot connect"))

app.use(express.json())
const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
        required: [true, "Please add title"]
    },
    location: {
        type: String,
        trim: true,
        required: true
    },
    client: {
        type: String,
        enum: ["VVIT Bachelor's", 'Infosys Springboard', 'Talentsprint', 'Kodekloud'],
        required: true
    },
    // dateShort: Date,
    // startDate: {
    //     type: Date,
    //     default: Date.now,
    //     required: false,
    //     min: '2026-11-01',
    //     max: '2030-11-01'
    // },
    // endDate: {
    //     type: Date,
    //     default: Date.now,
    //     required: false,
    //     min: '2026-12-01',
    //     max: '2030-11-01'
    // },
    link: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function(v) {
                return /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/.test(v);
            }
        }
    },
    description: {
        type: String,
        required: true,
        maxlength: [500, 'Description required']
    },
    tags: [{
        type: String,
        trim: true
    }]
},
{timestamps: true}
)


const Project = mongoose.model('Project', projectSchema);

app.post("/add-project", async (req, res) => {
    const { title, location, client, link, description, tags } = req.body;

    try {
        const newProject = await Project.create(req.body);

        return res.status(201).json({
            success: true,
            data: newProject
        });
    }
    catch(err)
    {
        res.status(400).send(err);
    }
})


app.listen(3200, () => console.log("App listening at port 3200"));