// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { BASE_URL } from "../../config";
// import "./singlevendor.css";
// import html2pdf from "html2pdf.js/dist/html2pdf";

// function SingleVendor() {
//     const { projectId, vendorId } = useParams();
//     const token = JSON.parse(localStorage.getItem("employeROyalmadeLogin"))?.token;
//     const [showAddMaterial, setShowAddMaterial] = useState(false);
//     const [materials, setMaterials] = useState([]);
//     const [selectedMaterial, setSelectedMaterial] = useState([]);
//     const [showBillModal, setShowBillModal] = useState(false);
//     const [showPaymentForm, setShowPaymentForm] = useState(false);
//     const [billDate, setBillDate] = useState("");
//     const [billAmount, setBillAmount] = useState("");
//     const [billRemark, setBillRemark] = useState("");
//     const [billStatus, setBillStatus] = useState("");
//     const [refreshKey, setRefreshKey] = useState(0);
//     const [materialEditFormShow, setMaterialEditFormShow] = useState(false);
//     const [updateMaterialName, setUpdateMaterialName] = useState("");
//     const [updateMaterialType, setUpdateMaterialType] = useState("");
//     const [updateMaterialQuantity, setUpdateMaterialQuantity] = useState("");
//     const [updateMaterialDate, setUpdateMaterialDate] = useState("");
//     const [updateMaterialPrice, setUpdateMaterialPrice] = useState("");
//     const [paymentId, setPaymentId] = useState("");
//     const [showUpdatePaymentForm, setShowUpdatePaymentForm] = useState(false);
//     const [updatePaymentDate, setUpdatePaymentDate] = useState("");
//     const [updatePaymentAmount, setUpdatePaymentAmount] = useState("");
//     const [updatePaymentStatus, setUpdatePaymentStatus] = useState("");
//     const [updatePaymentRemark, setUpdatePaymentRemark] = useState("");
//     const [paymentBillId, setPaymentBillId] = useState("");
//     const [name, setName] = useState("");
//     const [type, setType] = useState("");
//     const [quantity, setQuantity] = useState("");
//     const [addMaterialBillNo, setAddMaterialBillNo] = useState(1);
//     const [price, setPrice] = useState("");
//     const [materialId, setMaterialId] = useState("");
//     const [showNewdataBillData, setshowNewdataBillData] = useState([])
//     const [isLoading, setIsLoading] = useState(false);

//     // useEffect(() => {
//     //     async function getAllBillNo() {
//     //         try {
//     //             const response = await axios.get(`${BASE_URL}/filteredMaterials`, {
//     //                 params: { vendorId, projectId },
//     //                 headers: {
//     //                     Authorization: `Bearer ${token}`,
//     //                     "Content-Type": "application/json",
//     //                 },
//     //             });
//     //             setMaterials(response.data);
//     //             console.log(response.data)
//     //         } catch (error) {
//     //             console.error("Error fetching materials:", error);
//     //         }
//     //     }
//     //     if (vendorId && projectId) {
//     //         getAllBillNo();
//     //     }
//     // }, [vendorId, projectId, token, refreshKey]);

//     async function onShowBill(billNo) {
//         try {
//             const response = await axios.get(`${BASE_URL}/SingleBill/${billNo}/${projectId}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json",
//                 },
//             });
//             setSelectedMaterial(response.data);
//             setShowBillModal(true);
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     const handleAddPayment = (billNo) => {
//         setPaymentBillId(billNo);
//         setShowPaymentForm(true);
//     };

//     async function handleAddPaymentToBill(e) {
//         e.preventDefault();
//         const formData = {
//             payDate: billDate,
//             amount: billAmount.replace(/,/g, ""),
//             remark: billRemark,
//             paymentStatus: billStatus,
//             vendorId: vendorId,
//             projectId: projectId
//         };

//         try {
//             const response = await axios.post(`${BASE_URL}/Material/${paymentBillId}/payments`, formData, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             if (response.status === 200) {
//                 alert("Payment added Successfully");
//                 setRefreshKey(prev => prev + 1);
//                 setShowPaymentForm(false);
//                 setBillAmount("");
//                 setBillRemark("");
//                 setBillStatus("");
//                 setBillDate("");
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     async function handleDeletePayment(id) {
//         const confirmDelete = window.confirm("Are you sure to delete the Payment?");
//         if (!confirmDelete) return;

//         try {
//             const response = await axios.delete(`${BASE_URL}/VendorMeterialPayment/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             if (response.status === 200) {
//                 alert("Payment deleted");
//                 setRefreshKey(prev => prev + 1);
//                 onShowBill(paymentBillId);
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     async function handleEditMaterial(id) {
//         setMaterialId(id);
//         setMaterialEditFormShow(true);
//         try {
//             const response = await axios.get(`${BASE_URL}/Material/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             setAddMaterialBillNo(response.data.billNo);
//             setUpdateMaterialName(response.data.name);
//             setUpdateMaterialType(response.data.type);
//             setUpdateMaterialQuantity(response.data.quantity);
//             setUpdateMaterialDate(response.data.addedOn);
//             setUpdateMaterialPrice(response.data.price);
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     async function handleMaterialDelete(id) {
//         const confirmDelete = window.confirm("Are you sure to delete the material?");
//         if (!confirmDelete) return;

//         try {
//             const response = await axios.delete(`${BASE_URL}/DeleteVendorMeterial/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             if (response.status === 200) {
//                 alert("Material deleted");
//                 setRefreshKey(prev => prev + 1);
//                 onShowBill(addMaterialBillNo);
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     async function handleUpdateMaterial(e) {
//         e.preventDefault();
//         setIsLoading(true); // Start the loader

//         const updatedMaterial = {
//             id: materialId,
//             name: updateMaterialName,
//             type: updateMaterialType,
//             quantity: updateMaterialQuantity,
//             price: String(updateMaterialPrice || "").replace(/,/g, ""),
//             billNo: addMaterialBillNo,
//             addedOn: updateMaterialDate
//         };

//         try {
//             const response = await axios.put(`${BASE_URL}/UpdateMaterial/${materialId}`, updatedMaterial, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             if (response.status === 200) {
//                 alert("Material updated");
//                 setMaterialEditFormShow(false);
//                 setRefreshKey(prev => prev + 1);
//             }
//         } catch (error) {
//             console.error("Update failed:", error);
//         } finally {
//             setIsLoading(false); // Stop the loader
//         }
//     }
//     async function handleEditPayment(id) {
//         setPaymentId(id);
//         setShowUpdatePaymentForm(true);
//         try {
//             const response = await axios.get(`${BASE_URL}/SingleMeteralPayment/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             setPaymentBillId(response.data.billNo);
//             setUpdatePaymentDate(response.data.payDate);
//             setUpdatePaymentAmount(response.data.amount);
//             setUpdatePaymentRemark(response.data.remark);
//             setUpdatePaymentStatus(response.data.paymentStatus);
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     async function handleUpdatePayment(e) {
//         e.preventDefault();
//         const formData = {
//             vendorId,
//             projectId,
//             id: paymentId,
//             payDate: updatePaymentDate,
//             amount: String(updatePaymentAmount).replace(/,/g, ""),
//             remark: updatePaymentRemark,
//             billNo: paymentBillId,
//             paymentStatus: updatePaymentStatus
//         };

//         try {
//             const response = await axios.put(`${BASE_URL}/Material/${paymentBillId}/payments/${paymentId}`, formData, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             if (response.status === 200) {
//                 alert("Payment updated");
//                 setShowUpdatePaymentForm(false);
//                 setRefreshKey(prev => prev + 1);
//                 onShowBill(paymentBillId);
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     const handlePrint = () => {
//     const buttons = document.querySelectorAll(".material_edit_button, .material_delete_button");
//     const actionColumns = document.querySelectorAll(".action-column");
//     buttons.forEach(button => button.style.display = "none");
//     actionColumns.forEach(column => column.style.display = "none");
//     const element = document.getElementById("billDetails");
//     element.style.padding = "20px";

//     html2pdf()
//         .from(element)
//         .save(`Bill_${selectedMaterial.billNo}.pdf`) // Corrected template literal
//         .then(() => {
//             buttons.forEach(button => button.style.display = "inline-block");
//             actionColumns.forEach(column => column.style.display = "table-cell");
//             element.style.padding = "";
//         });
// };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const formData = [{
//             name,
//             billNo: addMaterialBillNo,
//             type,
//             quantity,
//             price: String(price).replace(/,/g, "")
//         }];

//         try {
//             const response = await axios.post(`${BASE_URL}/projects/${projectId}/${vendorId}/add-expense`, formData, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             alert("Form successfully submitted");
//             setShowAddMaterial(false);
//             setName("");
//             setType("");
//             setQuantity("");
//             setPrice("");
//             setAddMaterialBillNo("");
//             setRefreshKey(prev => prev + 1);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     async function handleDeleteBill(billNo) {
//         const confirmDelete = window.confirm("Are you sure to delete Bill?");
//         if (!confirmDelete) return;

//         try {
//             const response = await axios.delete(`${BASE_URL}/projects/${projectId}/${vendorId}/delete-bill/${billNo}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 }
//             });
//             if (response.status === 200) {
//                 alert("Bill deleted");
//                 setRefreshKey(prev => prev + 1);
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     useEffect(() => {
//         async function getNewBills() {
//             try {
//                 const response = await axios.get(`${BASE_URL}/bills/${vendorId}/${projectId}`, {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json"
//                     }
//                 })
//                 console.log(response.data)
//                 setMaterials(response.data)
//             } catch (error) {
//                 console.log(error)
//             }

//         }
//         getNewBills()
//     }, [refreshKey])

//     function showAllData() {
//         setShowBillModal(true)
//         setshowNewdataBillData(materials)
//     }
//     function handleclickPaymentButton(id) {
//         alert(id)
//     }
//     return (
//         <>
//             <div className="vendor-container">
//                 <div className="vendor-header">
//                     <h2>Vendor Materials</h2>
//                     <button onClick={() => setShowAddMaterial(true)} className="add-material-btn">
//                         Add Material
//                     </button>
//                 </div>

//                 {/* Add Material Modal */}
//                 {showAddMaterial && (
//                     <div className="modal-overlay">
//                         <div className="modal-content">
//                             <div className="modal-header">
//                                 <h3>Add New Material</h3>
//                                 <button onClick={() => setShowAddMaterial(false)} className="close-btn">×</button>
//                             </div>
//                             <form onSubmit={handleSubmit} className="material-form">
//                                 <div className="form-group">
//                                     <label>Name:</label>
//                                     <input
//                                         type="text"
//                                         value={name}
//                                         onChange={(e) => setName(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Type:</label>
//                                     <select value={type} onChange={(e) => setType(e.target.value)} required>
//                                         <option value="">Select Type</option>
//                                         <option value="MATERIAL">MATERIAL</option>
//                                         <option value="LABOUR">LABOUR</option>
//                                         <option value="OTHER">OTHER</option>
//                                     </select>
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Quantity:</label>
//                                     <input
//                                         type="number"
//                                         value={quantity}
//                                         onChange={(e) => setQuantity(Number(e.target.value))}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Bill No:</label>
//                                     <input
//                                         type="text"
//                                         value={addMaterialBillNo}
//                                         // onChange={(e) => setAddMaterialBillNo(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Price:</label>
//                                     <input
//                                         type="text"
//                                         value={price}
//                                         onChange={(e) => setPrice(e.target.value)}
//                                     />
//                                 </div>
//                                 <button type="submit" className="submit-btn">Submit</button>
//                             </form>
//                         </div>
//                     </div>
//                 )}
//                 {materials.length > 0 && (
//                     <div style={{ textAlign: "center", color: " #015f65", margin: "20px 0", fontSize: "28px", fontWeight: "bold" }}>
//                         <h1>{materials[0].vendor.projectName}</h1> {/* Display the project name of the first item */}
//                     </div>
//                 )}
//                 {/* Materials Table */}
//                 <table className="vendor-table">
//                     <thead>
//                         <tr>
//                             <th>Bill No</th>
//                             <th>Vendor Name</th>
//                             <th>Vendor Phone</th>
//                             <th>Total Amount</th>
//                             <th>Paid Amount</th>
//                             <th>Remaining Amount</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {materials.length > 0 ? (
//                             materials.map((material, index) => (
//                                 <tr key={index}>
//                                     <td>{material.billNo}</td>
//                                     <td>{material.vendor.name}</td>
//                                     <td>{material.vendor.phoneno}</td>
//                                     <td>{material.total}</td>
//                                     <td>{material.vendorPaidAmount}</td>
//                                     <td>{material.remainingAmount}</td>
//                                     <td className="action-buttons">
//                                         <button onClick={showAllData} className="view-btn">
//                                             Show Details
//                                         </button>
//                                         <button onClick={() => handleAddPayment(material.billNo)} className="payment-btn">
//                                             Add Payment
//                                         </button>
//                                         {/* <button onClick={() => handleDeleteBill(material.billNo)} className="delete-btn">
//                                         Delete Bill
//                                     </button> */}
//                                     </td>
//                                 </tr>
//                             ))
//                         ) : (
//                             <tr>
//                                 <td colSpan="2" className="no-data">No materials found</td>
//                             </tr>
//                         )}
//                     </tbody>
//                 </table>

//                 {/* Bill Details Modal */}
//                 {showBillModal && (
//                     <div className="modal-overlay">
//                         <div className="bill-modal-content">
//                             <div className="modal-header">
//                                 <div className="modal-actions">
//                                     {materials.map((material, index) => (
//                                         <button className="add-payment-btn" onClick={() => handleAddPayment(material.billNo)} >Add Payment</button>
//                                     ))}

//                                     <button onClick={handlePrint} className="print-btn">Print</button>
//                                     <button onClick={() => setShowBillModal(false)} className="close-btn">×</button>
//                                 </div>
//                             </div>

//                             {showNewdataBillData.map((bill, billIndex) => (
//                                 <div key={billIndex} id="billDetails" className="bill-details">
//                                     <h3 className="text-lg font-semibold mb-3">Bill No: {bill.billNo}</h3>

//                                     <p className="mt-6">  Material Table</p>
//                                     <table className="materials-table">
//                                         <thead>
//                                             <tr>
//                                                 <th>Name</th>
//                                                 <th>Type</th>
//                                                 <th>Quantity</th>
//                                                 <th>Date</th>
//                                                 <th>Price</th>
//                                                 <th className="action-column">Action</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody>
//                                             {bill.materials?.map((material) => (
//                                                 <tr key={material.id}>
//                                                     <td>{material.name}</td>
//                                                     <td>{material.type}</td>
//                                                     <td>{material.quantity}</td>
//                                                     <td>{new Date(material.addedOn).toLocaleDateString("en-GB")}</td>
//                                                     <td>₹{material.price.toLocaleString()}</td>
//                                                     <td className="action-column">
//                                                         <button onClick={() => handleEditMaterial(material.id)} className="edit-btn">Edit</button>
//                                                         <button onClick={() => handleMaterialDelete(material.id)} className="delete-btn">Delete</button>
//                                                     </td>
//                                                 </tr>
//                                             ))}
//                                         </tbody>
//                                     </table>

//                                     {/* Payments Table */}
//                                     <h4 className="mt-6">Payments</h4>
//                                     <table className="payments-table">
//                                         <thead>
//                                             <tr>
//                                                 <th>Date</th>
//                                                 <th>Amount</th>
//                                                 <th>Status</th>
//                                                 <th>Remark</th>
//                                                 <th className="action-column">Action</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody>
//                                             {bill.payment?.map((pay) => (
//                                                 <tr key={pay.id}>
//                                                     <td>{new Date(pay.expensePayDate).toLocaleDateString("en-GB")}</td>
//                                                     <td>₹{pay.expenseAmount.toLocaleString()}</td>
//                                                     <td>{pay.expensePayStatus}</td>
//                                                     <td>{pay.remark}</td>
//                                                     <td className="action-column">
//                                                         <button onClick={() => handleEditPayment(pay.id)} className="edit-btn">Edit</button>
//                                                         <button onClick={() => handleDeletePayment(pay.id)} className="delete-btn">Delete</button>
//                                                     </td>
//                                                 </tr>
//                                             ))}
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 )}

//                 {
//                     showBillModal && (
//                         <>
//                             {showNewdataBillData.map((bill, index) => (
//                                 <div key={index} className="mb-6">

//                                     <table border="1" className="mb-4 w-full">
//                                         <thead>
//                                             <tr>
//                                                 <th colSpan="5">Materials</th>
//                                             </tr>
//                                             <tr>
//                                                 <th>Name</th>
//                                                 <th>Price</th>
//                                                 <th>Quantity</th>
//                                                 <th>Type</th>
//                                                 <th>Added On</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody>
//                                             {bill.materials.map((mat, idx) => (
//                                                 <tr key={idx}>
//                                                     <td>{mat.name}</td>
//                                                     <td>₹{mat.price}</td>
//                                                     <td>{mat.quantity}</td>
//                                                     <td>{mat.type}</td>
//                                                     <td>{mat.addedOn}</td>
//                                                 </tr>
//                                             ))}
//                                         </tbody>
//                                     </table>

//                                     <table border="1" className="w-full">
//                                         <thead>
//                                             <tr>
//                                                 <th colSpan="4">Payments</th>
//                                             </tr>
//                                             <tr>
//                                                 <th>Amount</th>
//                                                 <th>Date</th>
//                                                 <th>Status</th>
//                                                 <th>Remark</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody>
//                                             {bill.payment.length > 0 ? (
//                                                 bill.payment.map((pay, i) => (
//                                                     <tr key={i}>
//                                                         <td>₹{pay.expenseAmount}</td>
//                                                         <td>{pay.expensePayDate}</td>
//                                                         <td>{pay.expensePayStatus}</td>
//                                                         <td>{pay.remark}</td>
//                                                     </tr>
//                                                 ))
//                                             ) : (
//                                                 <tr>
//                                                     <td colSpan="4">No payment records</td>
//                                                 </tr>
//                                             )}
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             ))}
//                         </>
//                     )
//                 }

//                 {/* Add Payment Modal */}
//                 {showPaymentForm && (
//                     <div className="modal-overlay">
//                         <div className="modal-content">
//                             <div className="modal-header">
//                                 <h3>Add Payment</h3>
//                                 <button onClick={() => setShowPaymentForm(false)} className="close-btn">×</button>
//                             </div>
//                             <form onSubmit={handleAddPaymentToBill} className="payment-form">
//                                 <div className="form-group">
//                                     <label>Date:</label>
//                                     <input
//                                         type="date"
//                                         value={billDate || new Date().toISOString().split("T")[0]}
//                                         onChange={(e) => setBillDate(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Amount:</label>
//                                     <input
//                                         type="text"
//                                         placeholder="Enter Amount"
//                                         value={billAmount}
//                                         onChange={(e) => setBillAmount(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Payment Method:</label>
//                                     <select
//                                         value={billStatus}
//                                         onChange={(e) => setBillStatus(e.target.value)}
//                                         required
//                                     >
//                                         <option value="">Select Payment Method</option>
//                                         <option value="CASH">Cash</option>
//                                         <option value="CHECK">Cheque</option>
//                                         <option value="UPI">UPI</option>
//                                         <option value="RTGS">RTGS</option>
//                                         <option value="NEFT">NEFT</option>
//                                     </select>
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Note:</label>
//                                     <input
//                                         type="text"
//                                         placeholder="Note"
//                                         value={billRemark}
//                                         onChange={(e) => setBillRemark(e.target.value)}
//                                     />
//                                 </div>
//                                 <button type="submit" className="submit-btn">Submit</button>
//                             </form>
//                         </div>
//                     </div>
//                 )}

//                 {/* Edit Material Modal */}
//                 {materialEditFormShow && (
//                     <div className="modal-overlay">
//                         <div className="modal-content">
//                             <div className="modal-header">
//                                 <h3>Edit Material</h3>
//                                 <button onClick={() => setMaterialEditFormShow(false)} className="close-btn">×</button>
//                             </div>
//                             <form onSubmit={handleUpdateMaterial} className="material-form">
//                                 <div className="form-group">
//                                     <label>Name:</label>
//                                     <input
//                                         type="text"
//                                         value={updateMaterialName}
//                                         onChange={(e) => setUpdateMaterialName(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Type:</label>
//                                     <input
//                                         type="text"
//                                         value={updateMaterialType}
//                                         onChange={(e) => setUpdateMaterialType(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Quantity:</label>
//                                     <input
//                                         type="text"
//                                         value={updateMaterialQuantity}
//                                         onChange={(e) => setUpdateMaterialQuantity(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Date:</label>
//                                     <input
//                                         type="date"
//                                         value={updateMaterialDate}
//                                         onChange={(e) => setUpdateMaterialDate(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Price:</label>
//                                     <input
//                                         type="text"
//                                         value={updateMaterialPrice}
//                                         onChange={(e) => setUpdateMaterialPrice(e.target.value)}
//                                     />
//                                 </div>
//                                 <button type="submit" className="submit-btn" disabled={isLoading}>
//                                     {isLoading ? "Submitting..." : "Update"}
//                                 </button>
//                             </form>
//                         </div>
//                     </div>
//                 )}

//                 {/* Edit Payment Modal */}
//                 {showUpdatePaymentForm && (
//                     <div className="modal-overlay">
//                         <div className="modal-content">
//                             <div className="modal-header">
//                                 <h3>Edit Payment</h3>
//                                 <button onClick={() => setShowUpdatePaymentForm(false)} className="close-btn">×</button>
//                             </div>
//                             <form onSubmit={handleUpdatePayment} className="payment-form">
//                                 <div className="form-group">
//                                     <label>Date:</label>
//                                     <input
//                                         type="date"
//                                         value={updatePaymentDate}
//                                         onChange={(e) => setUpdatePaymentDate(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Amount:</label>
//                                     <input
//                                         type="text"
//                                         value={updatePaymentAmount}
//                                         onChange={(e) => setUpdatePaymentAmount(e.target.value)}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Payment Method:</label>
//                                     <select
//                                         value={updatePaymentStatus}
//                                         onChange={(e) => setUpdatePaymentStatus(e.target.value)}
//                                         required
//                                     >
//                                         <option value="">Select Payment Method</option>
//                                         <option value="CASH">Cash</option>
//                                         <option value="CHECK">Cheque</option>
//                                         <option value="UPI">UPI</option>
//                                         <option value="RTGS">RTGS</option>
//                                         <option value="NEFT">NEFT</option>
//                                     </select>
//                                 </div>
//                                 <div className="form-group">
//                                     <label>Remark:</label>
//                                     <input
//                                         type="text"
//                                         placeholder="Remark"
//                                         value={updatePaymentRemark}
//                                         onChange={(e) => setUpdatePaymentRemark(e.target.value)}
//                                     />
//                                 </div>
//                                 <button type="submit" className="submit-btn">Update</button>
//                             </form>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </>
//     );
// }

// export default SingleVendor;

import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../config";
import html2pdf from "html2pdf.js/dist/html2pdf";
import "./singlevendor.css";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function SingleVendor() {
  const { projectId, vendorId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const vendorName = queryParams.get("name") || "Unknown Vendor";
  const token = JSON.parse(
    localStorage.getItem("employeROyalmadeLogin")
  )?.token;
  const printRef = useRef();

  const [materialData, setMaterialData] = useState([]);
  const [payments, setPayments] = useState([]);
  const [showAddMaterialModal, setShowAddMaterialModal] = useState(false);
  const [showEditMaterialModal, setShowEditMaterialModal] = useState(false);
  const [editFormData, setEditFormData] = useState({
    materialId: null,
    date: "",
    items: [],
  });
  const [formData, setFormData] = useState({
    date: "",
    items: [{ name: "", price: "", unit: "", quantity: "" }],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  // Function to format numbers with commas, handling undefined/null
  const formatNumber = (num) => {
    if (num === undefined || num === null) return "0";
    return Number(num)
      .toFixed(2)
      .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Function to handle print
  const handlePrint = () => {
    setIsPrinting(true);
    requestAnimationFrame(() => {
      const element = printRef.current;
      const opt = {
        margin: 10,
        filename: `Vendor_${vendorName}_Materials_and_Payments.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };
      html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => {
          setIsPrinting(false);
        });
    });
  };

  // Function to add new item to form (add modal)
  const addItem = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        { name: "", price: "", unit: "", quantity: "" },
      ],
    });
  };

  // Function to add new item to edit form
  const addEditItem = () => {
    setEditFormData({
      ...editFormData,
      items: [
        ...editFormData.items,
        { itemId: null, name: "", price: "", unit: "", quantity: "" },
      ],
    });
  };

  // Function to remove item from form (add modal)
  const removeItemFromForm = (index) => {
    if (formData.items.length > 1) {
      const updatedItems = formData.items.filter((_, i) => i !== index);
      setFormData({
        ...formData,
        items: updatedItems,
      });
    }
  };

  // Function to remove item from edit form
  const removeItemFromEditForm = (index) => {
    if (editFormData.items.length > 1) {
      const updatedItems = editFormData.items.filter((_, i) => i !== index);
      setEditFormData({
        ...editFormData,
        items: updatedItems,
      });
    }
  };

  // Function to handle input changes (add modal)
  const handleInputChange = (index, field, value) => {
    const updatedItems = formData.items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    setFormData({
      ...formData,
      items: updatedItems,
    });
  };

  // Function to handle input changes (edit modal)
  const handleEditInputChange = (index, field, value) => {
    const updatedItems = editFormData.items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    setEditFormData({
      ...editFormData,
      items: updatedItems,
    });
  };

  // Function to handle form submission (add materials)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        materials: [
          {
            date: formData.date,
            items: formData.items
              .map((item) => ({
                name: item.name,
                price: parseFloat(item.price),
                unit: item.unit,
                quantity: parseInt(item.quantity),
              }))
              .filter(
                (item) => item.name && item.price && item.unit && item.quantity
              ),
          },
        ],
      };

      const response = await axios.post(
        `${BASE_URL}/add?vendorId=${vendorId}&projectId=${projectId}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status === 200 || response.status === 201) {
        alert("Materials added successfully!");
        setShowAddMaterialModal(false);
        setFormData({
          date: "",
          items: [{ name: "", price: "", unit: "", quantity: "" }],
        });
        await getAllMaterialData();
      }
    } catch (error) {
      console.error("Error saving materials:", error);
      let errorMessage = "An unexpected error occurred. Please try again.";
      if (error.response) {
        const status = error.response.status;
        const responseData = error.response.data;
        if (typeof responseData === "string") {
          errorMessage = responseData;
        } else if (responseData && typeof responseData === "object") {
          errorMessage =
            responseData.message ||
            responseData.error ||
            `Server error: ${status}`;
        } else {
          errorMessage = `Server error: ${status}`;
        }
      } else if (error.request) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      }
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to handle edit form submission
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        materialId: editFormData.materialId,
        items: editFormData.items
          .map((item) => ({
            itemId: item.itemId || null,
            name: item.name,
            price: parseFloat(item.price),
            unit: item.unit,
            quantity: parseInt(item.quantity),
            totaliteamPrice: parseFloat(item.price) * parseInt(item.quantity),
          }))
          .filter(
            (item) => item.name && item.price && item.unit && item.quantity
          ),
      };

      const response = await axios.put(`${BASE_URL}/update-items`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200 || response.status === 201) {
        alert("Materials updated successfully!");
        setShowEditMaterialModal(false);
        setEditFormData({
          materialId: null,
          date: "",
          items: [],
        });
        await getAllMaterialData();
      }
    } catch (error) {
      console.error("Error updating materials:", error);
      let errorMessage = "An unexpected error occurred. Please try again.";
      if (error.response) {
        const status = error.response.status;
        const responseData = error.response.data;
        if (typeof responseData === "string") {
          errorMessage = responseData;
        } else if (responseData && typeof responseData === "object") {
          errorMessage =
            responseData.message ||
            responseData.error ||
            `Server error: ${status}`;
        } else {
          errorMessage = `Server error: ${status}`;
        }
      } else if (error.request) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      }
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to handle delete entire date group
  const handleDeleteGroup = async (materialId) => {
    if (
      !window.confirm(
        `Are you sure you want to delete all materials for this date group?`
      )
    ) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.delete(
        `${BASE_URL}/delete-all-material/${materialId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200 || response.status === 204) {
        alert("All materials deleted successfully!");
        await getAllMaterialData();
      }
    } catch (error) {
      console.error("Error deleting material group:", error);
      let errorMessage = "An unexpected error occurred. Please try again.";
      if (error.response) {
        const status = error.response.status;
        const responseData = error.response.data;
        if (typeof responseData === "string") {
          errorMessage = responseData;
        } else if (responseData && typeof responseData === "object") {
          errorMessage =
            responseData.message ||
            responseData.error ||
            `Server error: ${status}`;
        } else {
          errorMessage = `Server error: ${status}`;
        }
      } else if (error.request) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      }
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to remove single item from table
  const removeSingleItem = async (itemId) => {
    if (!window.confirm("Are you sure you want to delete this material?")) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.delete(`${BASE_URL}/delete-item/${itemId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200 || response.status === 204) {
        alert("Material deleted successfully!");
        await getAllMaterialData();
      }
    } catch (error) {
      console.error("Error deleting single material:", error);
      if (error.response) {
        alert(
          `Error deleting material: ${error.response.status} - ${
            error.response.data?.message || "Server error"
          }`
        );
      } else if (error.request) {
        alert("Network error. Please check your connection and try again.");
      } else {
        alert("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Function to close add modal
  const closeModal = () => {
    setShowAddMaterialModal(false);
    setFormData({
      date: "",
      items: [{ name: "", price: "", unit: "", quantity: "" }],
    });
  };

  // Function to close edit modal
  const closeEditModal = () => {
    setShowEditMaterialModal(false);
    setEditFormData({
      materialId: null,
      date: "",
      items: [],
    });
  };

  // Function to handle edit button click
  const handleEdit = (group) => {
    setEditFormData({
      materialId: group.materialId,
      date: group.date,
      items: group.items.map((item) => ({
        itemId: item.itemId,
        name: item.name,
        price: item.price.toString(),
        unit: item.unit,
        quantity: item.quantity.toString(),
      })),
    });
    setShowEditMaterialModal(true);
  };

  async function getAllMaterialData() {
    try {
      const response = await axios.get(
        `${BASE_URL}/all?vendorId=${vendorId}&projectId=${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setMaterialData([response.data]);
    } catch (error) {
      console.error("Error fetching material data:", error);
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response data:", error.response.data);
      } else if (error.request) {
        console.error("Network error:", error.request);
      } else {
        console.error("Error details:", error.message);
      }
    }
  }

  async function fetchPayments() {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${BASE_URL}/show-All-payment?vendorId=${vendorId}&projectId=${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setPayments(response.data);
    } catch (error) {
      console.error("Error fetching payments:", error);
      alert("Error fetching payments. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getAllMaterialData();
    fetchPayments();
  }, [vendorId, projectId]);

  // Calculate totals
  const calculateTotals = () => {
    let totalAmount = 0;
    let totalPaid = 0;
    let totalBalance = 0;

    materialData.forEach((data) => {
      totalAmount += Number(data.totalAmount) || 0;
      totalPaid += Number(data.amountPaid) || 0;
      totalBalance += Number(data.balanceAmount) || 0;
    });

    return { totalAmount, totalPaid, totalBalance };
  };

  const { totalAmount, totalPaid, totalBalance } = calculateTotals();

  // Process merged data for display, grouped by date
  const processMergedDataForDisplay = () => {
    const allEntries = [];

    // Process material data
    materialData.forEach((data) => {
      if (data.materials && Array.isArray(data.materials)) {
        data.materials.forEach((materialGroup) => {
          if (materialGroup.items && Array.isArray(materialGroup.items)) {
            materialGroup.items.forEach((item) => {
              allEntries.push({
                type: "material",
                id: materialGroup.materialId,
                date: materialGroup.date,
                materialName: item.name,
                unit: item.unit,
                price: item.price,
                quantity: item.quantity,
                totalItemPrice: item.totaliteamPrice,
                itemId: item.itemId,
                paidAmount: null, // No paid amount for material
                remark: null, // No remark for material
                materialGroup: {
                  materialId: materialGroup.materialId,
                  date: materialGroup.date,
                  items: materialGroup.items,
                },
              });
            });
          }
        });
      }
    });

    // Process payment data
    payments.forEach((payment) => {
      allEntries.push({
        type: "payment",
        id: payment.id,
        date: payment.payDate,
        materialName: "Payment",
        unit: "-",
        price: null,
        quantity: null,
        totalItemPrice: null,
        paidAmount: payment.amount,
        remark: payment.remark,
      });
    });

    // Group by date
    const groupedByDate = allEntries.reduce((acc, entry) => {
      const date = entry.date;
      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(entry);
      return acc;
    }, {});

    // Sort dates (newest first) and flatten entries
    return Object.keys(groupedByDate)
      .sort((a, b) => new Date(b) - new Date(a))
      .reduce((acc, date) => {
        // Sort entries within the same date: materials first, then payments
        const sortedEntries = groupedByDate[date].sort((a, b) => {
          if (a.type === b.type) return 0;
          return a.type === "material" ? -1 : 1; // Materials before payments
        });
        return [...acc, ...sortedEntries];
      }, []);
  };

  const mergedData = processMergedDataForDisplay();

  function handleAddPayment() {
    navigate(`/addpayment/${projectId}/${vendorId}/${vendorName}`);
  }

  return (
    <div className="singleVendor-container">
      <div className="singleVendor-header">
        <h2 className="singleVendor-title">Vendor Details: {vendorName}</h2>
        <div className="singleVendor-header-buttons">
          <button
            onClick={() => {
              setFormData({
                date: "",
                items: [{ name: "", price: "", unit: "", quantity: "" }],
              });
              setShowAddMaterialModal(true);
            }}
            className="singleVendor-add-button"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Add Material"}
          </button>
          <button
            className="singleVendor-add-button"
            onClick={handleAddPayment}
          >
            Add Payment
          </button>
          <button onClick={handlePrint} className="singleVendor-print-button">
            Print Table
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="singleVendor-summary">
        {[
          {
            title: "Total Amount",
            value: `₹${formatNumber(totalAmount)}`,
            bg: "singleVendor-card-blue",
          },
          {
            title: "Paid",
            value: `₹${formatNumber(totalPaid)}`,
            bg: "singleVendor-card-green",
          },
          {
            title: "Remaining",
            value: `₹${formatNumber(totalBalance)}`,
            bg: "singleVendor-card-red",
          },
        ].map((card, index) => (
          <div key={index} className={`singleVendor-card ${card.bg}`}>
            <h3 className="singleVendor-card-title">{card.title}</h3>
            <p className="singleVendor-card-value">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Printable Area */}
      <div ref={printRef} className="singleVendor-print-area">
        <h3 className="singleVendor-print-title">Vendor: {vendorName}</h3>
        <h4 className="singleVendor-table-title">Materials and Payments</h4>
        <div className="singleVendor-table-wrapper">
          <table className="singleVendor-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Material Name</th>
                <th>Unit</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total Amount</th>
                <th>Paid Amount</th>
                <th>Remark</th>
                {!isPrinting && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {mergedData.length > 0 ? (
                mergedData.map((entry, index) => (
                  <tr
                    key={`${entry.type}-${entry.id}-${index}`}
                    className={
                      entry.type === "payment"
                        ? "singleVendor-payment-row"
                        : "singleVendor-material-row"
                    }
                  >
                    <td>
                      {new Date(entry.date)
                        .toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        })
                        .split("/")
                        .join("-")}
                    </td>
                    <td>{entry.materialName}</td>
                    <td>{entry.unit}</td>
                    <td>
                      {entry.price !== null
                        ? `₹${formatNumber(entry.price)}`
                        : "-"}
                    </td>
                    <td>{entry.quantity !== null ? entry.quantity : "-"}</td>
                    <td>
                      {entry.totalItemPrice !== null
                        ? `₹${formatNumber(entry.totalItemPrice)}`
                        : "-"}
                    </td>
                    <td>
                      {entry.paidAmount !== null
                        ? `₹${formatNumber(entry.paidAmount)} (paid)`
                        : "-"}
                    </td>
                    <td>{entry.remark || "-"}</td>
                    {!isPrinting && (
                      <td>
                        {entry.type === "material" ? (
                          <div className="singleVendor-material-actions">
                            <div className="singleVendor-group-actions">
                              <button
                                onClick={() => handleEdit(entry.materialGroup)}
                                className="singleVendor-edit-button"
                                title={`Edit materials for ${entry.date}`}
                                disabled={isLoading}
                              >
                                <FaRegEdit />
                              </button>
                              <button
                                onClick={() => handleDeleteGroup(entry.id)}
                                className="singleVendor-group-delete-button"
                                title={`Delete materials for ${entry.date}`}
                                disabled={isLoading}
                              >
                                <MdDelete />
                              </button>
                            </div>
                          </div>
                        ) : (
                          "-"
                        )}
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={isPrinting ? 8 : 9}
                    className="singleVendor-no-data"
                  >
                    No materials or payments found
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="singleVendor-table-footer">
                <td colSpan={5}></td>
                <td className="singleVendor-footer-label">Total Paid:</td>
                <td className="singleVendor-footer-value">
                  ₹{formatNumber(totalPaid)}
                </td>
                <td colSpan={isPrinting ? 1 : 2}></td>
              </tr>
              <tr className="singleVendor-table-footer">
                <td colSpan={5}></td>
                <td className="singleVendor-footer-label">Balance Amount:</td>
                <td className="singleVendor-footer-value">
                  ₹{formatNumber(totalBalance)}
                </td>
                <td colSpan={isPrinting ? 1 : 2}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Add Material Modal */}
      {showAddMaterialModal && (
        <div className="singleVendor-modal-overlay">
          <div className="singleVendor-modal">
            <div className="singleVendor-modal-header">
              <h3 className="singleVendor-modal-title">Add Materials</h3>
              <button
                onClick={closeModal}
                className="singleVendor-modal-close"
                aria-label="Close modal"
                disabled={isLoading}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="singleVendor-form">
              <div className="singleVendor-form-group">
                <label className="singleVendor-form-label">Date *</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="singleVendor-form-input"
                  required
                  disabled={isLoading}
                />
              </div>
              {formData.items.map((item, index) => (
                <div key={index} className="singleVendor-item-group">
                  <h4 className="singleVendor-item-title">Item {index + 1}</h4>
                  <div className="singleVendor-item-row">
                    <div className="singleVendor-form-group">
                      <label className="singleVendor-form-label">
                        Material Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., iron, sand"
                        value={item.name}
                        onChange={(e) =>
                          handleInputChange(index, "name", e.target.value)
                        }
                        className="singleVendor-form-input"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="singleVendor-form-group">
                      <label className="singleVendor-form-label">
                        Price * (₹)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="750.00"
                        value={item.price}
                        onChange={(e) =>
                          handleInputChange(index, "price", e.target.value)
                        }
                        className="singleVendor-form-input"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="singleVendor-form-group">
                      <label className="singleVendor-form-label">Unit *</label>
                      <input
                        type="text"
                        placeholder="e.g., ton, kg, meter"
                        value={item.unit}
                        onChange={(e) =>
                          handleInputChange(index, "unit", e.target.value)
                        }
                        className="singleVendor-form-input"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="singleVendor-form-group">
                      <label className="singleVendor-form-label">
                        Quantity *
                      </label>
                      <input
                        type="number"
                        placeholder="50"
                        value={item.quantity}
                        onChange={(e) =>
                          handleInputChange(index, "quantity", e.target.value)
                        }
                        className="singleVendor-form-input"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="singleVendor-form-group">
                      <button
                        type="button"
                        onClick={() => removeItemFromForm(index)}
                        className="singleVendor-remove-button"
                        title="Remove this item"
                        disabled={isLoading}
                      >
                        {isLoading ? "..." : "Remove"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="singleVendor-form-actions">
                <button
                  type="button"
                  onClick={addItem}
                  className="singleVendor-add-item-button"
                  disabled={isLoading}
                >
                  {isLoading ? "..." : "+ Add Another Item"}
                </button>
                <div className="singleVendor-submit-buttons">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="singleVendor-cancel-button"
                    disabled={isLoading}
                  >
                    {isLoading ? "..." : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="singleVendor-submit-button"
                    disabled={isLoading || formData.items.length === 0}
                  >
                    {isLoading ? "Saving..." : "Add Materials"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Material Modal */}
      {showEditMaterialModal && (
        <div className="singleVendor-modal-overlay">
          <div className="singleVendor-modal">
            <div className="singleVendor-modal-header">
              <h3 className="singleVendor-modal-title">Edit Materials</h3>
              <button
                onClick={closeEditModal}
                className="singleVendor-modal-close"
                aria-label="Close modal"
                disabled={isLoading}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleEditSubmit} className="singleVendor-form">
              <div className="singleVendor-form-group">
                <label className="singleVendor-form-label">Date *</label>
                <input
                  type="date"
                  value={editFormData.date}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, date: e.target.value })
                  }
                  className="singleVendor-form-input"
                  required
                  disabled={isLoading}
                />
              </div>
              {editFormData.items.map((item, index) => (
                <div key={index} className="singleVendor-item-group">
                  <h4 className="singleVendor-item-title">Item {index + 1}</h4>
                  <div className="singleVendor-item-row">
                    <div className="singleVendor-form-group">
                      <label className="singleVendor-form-label">
                        Material Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., iron, sand"
                        value={item.name}
                        onChange={(e) =>
                          handleEditInputChange(index, "name", e.target.value)
                        }
                        className="singleVendor-form-input"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="singleVendor-form-group">
                      <label className="singleVendor-form-label">
                        Price * (₹)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="750.00"
                        value={item.price}
                        onChange={(e) =>
                          handleEditInputChange(index, "price", e.target.value)
                        }
                        className="singleVendor-form-input"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="singleVendor-form-group">
                      <label className="singleVendor-form-label">Unit *</label>
                      <input
                        type="text"
                        placeholder="e.g., ton, kg, meter"
                        value={item.unit}
                        onChange={(e) =>
                          handleEditInputChange(index, "unit", e.target.value)
                        }
                        className="singleVendor-form-input"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="singleVendor-form-group">
                      <label className="singleVendor-form-label">
                        Quantity *
                      </label>
                      <input
                        type="number"
                        placeholder="50"
                        value={item.quantity}
                        onChange={(e) =>
                          handleEditInputChange(
                            index,
                            "quantity",
                            e.target.value
                          )
                        }
                        className="singleVendor-form-input"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div className="singleVendor-form-group">
                      <button
                        type="button"
                        onClick={() => removeItemFromEditForm(index)}
                        className="singleVendor-remove-button"
                        title="Remove this item"
                        disabled={isLoading}
                      >
                        {isLoading ? "..." : "Remove"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="singleVendor-form-actions">
                <button
                  type="button"
                  onClick={addEditItem}
                  className="singleVendor-add-item-button"
                  disabled={isLoading}
                >
                  {isLoading ? "..." : "+ Add Another Item"}
                </button>
                <div className="singleVendor-submit-buttons">
                  <button
                    type="button"
                    onClick={closeEditModal}
                    className="singleVendor-cancel-button"
                    disabled={isLoading}
                  >
                    {isLoading ? "..." : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="singleVendor-submit-button"
                    disabled={isLoading || editFormData.items.length === 0}
                  >
                    {isLoading ? "Saving..." : "Update Materials"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SingleVendor;
