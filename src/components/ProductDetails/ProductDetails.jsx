import React, { use, useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';
import Swal from 'sweetalert2';

const ProductDetails = () => {
    const { _id: productId } = useLoaderData();
    const [bids, setBids] = useState([]);
    const bidModalRef = useRef(null);
    const { user } = use(AuthContext);

    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${productId}`)
            .then(res => res.json())
            .then(data => {
                console.log("bids for this product", data);
                setBids(data);
            })
    }, [productId])

    const handleModalBidBtn = () => {
        bidModalRef.current.showModal();
    }
    const handleBidSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bidPrice = e.target.bidPrice.value;

        console.log({ productId, name, email, bidPrice });

        const newBid = {
            product: productId,
            buyer_name: name,
            buyer_email: email,
            bid_price: Number(bidPrice),
            status: "Pending"
        }

        fetch('http://localhost:3000/bids', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    bidModalRef.current.close();
                    Swal.fire("Your bid has successfully placed!");

                    newBid._id = data.insertedId;
                    const newBids = [...bids, newBid];
                    newBids.sort((a, b) => b.bid_price - a.bid_price);
                    setBids(newBids);
                }
            })

    }


    return (
        <div>
            {/* product details div */}
            <div>
                <div></div>
                <div>

                    <button onClick={handleModalBidBtn} className="btn btn-primary">I want to bid this product</button>

                    <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg">Give seller your offered price</h3>

                            <form onSubmit={handleBidSubmit}>
                                <fieldset className="fieldset">

                                    <label className="label">Name</label>
                                    <input type="text" name='name' className="input cursor-not-allowed" defaultValue={user?.displayName || ""} readOnly />

                                    <label className="label">Email</label>
                                    <input type="email" name='email' className="input cursor-not-allowed" defaultValue={user?.email || ""} readOnly />

                                    <label className="label">Bid Amount</label>
                                    <input type="number" name='bidPrice' className="input" placeholder='Your Bid' required />

                                    <button className="btn btn-neutral mt-4">Submit</button>
                                </fieldset>
                            </form>

                            <div className="modal-action">
                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn">Close</button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>
            {/* bids div */}
            <div>
                <h3 className='text-3xl'>Bids for this product: <span className='text-primary'>{bids.length}</span></h3>

                <div className="overflow-x-auto">
                    <table className="table table-zebra">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>SL No.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}
                            {
                                bids.map((bidd, index) =>
                                    <tr>
                                        <th>{index + 1}</th>
                                        <td>{bidd.buyer_name}</td>
                                        <td>{bidd.buyer_email}</td>
                                        <td>{bidd.bid_price}</td>
                                        <td><button className="btn btn-ghost btn-xs">details</button></td>
                                    </tr>
                                )
                            }
                            {/* row 2 */}

                            {/* row 3 */}

                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
};

export default ProductDetails;