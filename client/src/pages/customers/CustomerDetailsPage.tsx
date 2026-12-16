import { useEffect, useState } from "react";
import { useParams } from "react-router";
import customersApi from "../../features/customers";
import type { Customers } from "../../types/customers.types";
import { useNavigate } from "react-router";
import CustomerForm from "../../components/ui/CustomerForm";

function CustomerDetailsPage() {
    const navigate = useNavigate();

    const { id } = useParams<string>();
    const [customer, setCustomer] = useState<Customers | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState<boolean>(false);

    useEffect(() => {
        const getCustomer = async () => {
            try {
                const customerId = Number(id);
                const data = await customersApi.getCustomerById(customerId);

                setCustomer(data);
            } catch (err) {
                console.error(err);

                if (err instanceof Error) {
                    setError(err.message ?? "Failed to get customer.");
                } else {
                    setError("Something went wrong. Please try again.");
                }
            } finally {
                setLoading(false);
            }
        };

        getCustomer();

    }, [id]);

    const handleDelete = async () => {
        try {
            setLoading(true);
            const customerId = Number(id);

            const data = await customersApi.deleteCustomer(customerId);
            setMessage(data);

            navigate("/customers");
        } catch (err: unknown) {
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

    const handleForm = () => {
        setShowForm(true);
    };

    const handleEdit = async (customer: Omit<Customers, "id">) => {
        try {
            const customerId = Number(id);
            const data = await customersApi.editCustomer(customerId, customer);

            setCustomer(data.customer);
            setMessage(data.message ?? "Customer updated successfully.");
            setShowForm(false);
        } catch (err: unknown) {
            console.error(err);

            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        }
    };

    if (loading) {
        return <p>Loading customer...</p>
    }

    if (message) {
        alert(message);
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <div>
            <h1>Customer Details Page</h1>

            {customer ? (
                <div>
                    <p>{customer.name}</p>
                    <p>{customer.email}</p>
                    <p>{customer.phone_num}</p>

                    <button onClick={handleForm}>Edit</button>
                    <button onClick={handleDelete}>Delete</button>
                </div>
            ) : (
                <p>Customer not found.</p>
            )}

            {showForm && <CustomerForm customer={customer} onSubmit={handleEdit} onClose={() => setShowForm(false)}/>}
        </div>
    )
}

export default CustomerDetailsPage;