import React, { useState } from 'react';

// Main App Component
// This is the parent component that manages the state for the entire application.
const App = () => {
  // State to hold the list of contacts
  const [contacts, setContacts] = useState([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '123-456-7890' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '098-765-4321' },
  ]);

  // Function to add a new contact to the list
  // This function is passed down to the AddContactForm component as a prop.
  const addContact = (contact) => {
    setContacts([...contacts, { id: contacts.length + 1, ...contact }]);
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Contact Manager</h1>
          <p className="text-gray-500 mt-2">A simple app to manage your contacts.</p>
        </header>
        <main className="max-w-4xl mx-auto">
          {/* AddContactForm Component */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Add New Contact</h2>
            <AddContactForm onAddContact={addContact} />
          </div>

          {/* ContactList Component */}
          <div className="bg-white p-6 rounded-lg shadow-md">
             <h2 className="text-2xl font-semibold text-gray-700 mb-4">Contact List</h2>
            <ContactList contacts={contacts} />
          </div>
        </main>
      </div>
    </div>
  );
};

// AddContactForm Component
// This component renders a form to add a new contact.
// It receives the 'onAddContact' function via props to lift the state up.
const AddContactForm = ({ onAddContact }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
        // A simple validation check
        alert("Please fill in all fields.");
        return;
    }
    // Call the function passed from the parent component
    onAddContact({ name, email, phone });
    // Clear the form fields
    setName('');
    setEmail('');
    setPhone('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-600">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Enter name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-600">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Enter email"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-600">Phone</label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Enter phone number"
        />
      </div>
      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Add Contact
      </button>
    </form>
  );
};

// ContactList Component
// This component receives the 'contacts' array via props and maps over it
// to render a ContactCard for each contact.
const ContactList = ({ contacts }) => {
  return (
    <div className="space-y-4">
      {contacts.length > 0 ? (
        contacts.map(contact => (
          <ContactCard key={contact.id} contact={contact} />
        ))
      ) : (
        <p className="text-center text-gray-500">No contacts yet. Add one above!</p>
      )}
    </div>
  );
};

// ContactCard Component
// This is a presentational component that receives a single 'contact' object
// via props and displays its details.
const ContactCard = ({ contact }) => {
  return (
    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center space-x-4">
       <div className="flex-shrink-0 h-12 w-12 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xl font-bold">
         {contact.name.charAt(0).toUpperCase()}
       </div>
       <div className="flex-grow">
        <h3 className="text-lg font-semibold text-gray-800">{contact.name}</h3>
        <p className="text-sm text-gray-600">{contact.email}</p>
        <p className="text-sm text-gray-500">{contact.phone}</p>
      </div>
    </div>
  );
};

export default App;
