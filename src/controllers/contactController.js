import Contact  from "../models/Contact.js";

// get all contacts
export const getContacts = async(req, res) =>{

    try{
         const contacts = await  Contact.find();
         res.json(contacts);


    }catch(error){
        res.status(500).json({message: error.message})
    }
    
}

// add new contact

export const addContact = async(req,res) =>{

      try {
        const contact = new Contact(req.body);
        await contact.save();
        res.status(201).json(contact);
      } catch (error) {
         res.status(400).json({message: error.message});
      }
}