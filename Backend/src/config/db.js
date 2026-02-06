import mongoose from 'mongoose';

const connectDB=async()=>{
    try{
        mongoose.connection.on('connected',()=>{
            console.log('DB Connected Successfully');
        })

        let mongodbURI=process.env.MONGODB_URI
        if (!mongodbURI){
            console.log('Issue in mongodbURI')
        }
        if (mongodbURI.endsWith('/')){
            mongodbURI=mongodbURI.slice(0,-1);
        }
        const projectName='Task_management';
        await mongoose.connect(`${mongodbURI}/${projectName}`)
    }catch(err){
        console.log("Error in mongodb connection:",err);
    }
}

export default connectDB;