import { useState, useEffect } from "react";
import type { Customers } from "../../types/customers.types";
import customersApi from "../../features/customers";
import { Link } from "react-router";
import CustomerForm from "../../components/ui/CustomerForm";

import "./customerPage.css";

function CustomerPage() {
    const [customers, setCustomers] = useState<Customers[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState<boolean>(false);

    useEffect(() => {
        const getAllCustomers = async () => {
            try {
                const data = await customersApi.getAllCustomers();
                setCustomers(data);

                console.log(data);
            } catch (err) {
                console.error(err);

                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Something went wrong... Please try again.");
                }
            } finally {
                setLoading(false);
            }
        };

        getAllCustomers()
    }, []);

    const handleForm = () => {
        setShowForm(true);
    };

    const handleSubmit = async (customer: Omit<Customers, "id">) => {
        setLoading(true);
        try {
            const data = await customersApi.createCustomer(customer);

            console.log(data);

            setCustomers((prevCustomers) => [
                ...prevCustomers, 
                data.customer
            ]);

            alert(data.message);
            setShowForm(false);
        } catch (err) {
            console.error(err);

            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return <p>Loading customers...</p>
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="customer-container">
            <h1>Welcome to the customer page!</h1>
            <button onClick={handleForm}>Create</button>
            {customers.length > 0 ? (
                <ul>
                    {customers.map((customer) => (
                        <Link
                            to={`/customers/${customer.id}`}
                            key={customer.id}
                            className="customer-list"
                        >
                            <li key={customer.id}>
                                <p>{customer.name}</p>
                                <p>{customer.email}</p>
                                <p>{customer.phone_num}</p>
                            </li>
                        </Link>
                    ))}
                </ul>
            ) : (
                <p>No customers found.</p>
            )}

            {showForm && <CustomerForm customer={null} onSubmit={handleSubmit} onClose={() => setShowForm(false)} />}
        </div>
    )
}

export default CustomerPage;