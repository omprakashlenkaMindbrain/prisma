const prisma = require("../DB/db.config.js");

const createFullInvoice = async (req, res) => {
    try {
        const { 
            customerName, 
            customerEmail, 
            invoiceNo, 
            receiptNo, 
            lrNumber, 
            items 
        } = req.body;

        const result = await prisma.$transaction(async (tx) => {
            
            const customer = await tx.customer.upsert({
                where: { email: customerEmail },
                update: { name: customerName },
                create: { name: customerName, email: customerEmail }
            });

            const invoice = await tx.invoice.create({
                data: {
                    invoiceNo,
                    receiptNo,
                    lrNumber,
                    customerId: customer.id,
                    items: {
                        create: await Promise.all(items.map(async (item) => {
                            const product = await tx.product.upsert({
                                where: { id: item.productId || 0 },
                                update: {},
                                create: {
                                    name: item.name,
                                    description: item.description,
                                    price: parseFloat(item.price)
                                }
                            });

                            return {
                                productId: product.id,
                                quantity: parseInt(item.quantity),
                                salePrice: parseFloat(item.price)
                            };
                        }))
                    }
                },
                include: {
                    items: { include: { product: true } },
                    customer: true
                }
            });

            return invoice;
        });

        return res.status(201).json({ status: 201, data: result, message: "One-page invoice created!" });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ status: 500, message: err.message });
    }
};




const getProducts = async (req, res) => {
    try {


        const page=parseInt(req.query.page) || 1
        const limit=parseInt(req.query.limit) || 2

        const skip=(page-1)* limit;

        const totalproduct=await prisma.product.count();

        const products = await prisma.product.findMany({
            include: {
                invoices: {
                    include: {
                        invoice: true 
                    }
                }
            },
            orderBy:{
                id:"desc"
            }
        });
        return res.json({ status: 200, data: products, pagination:{
            total:totalproduct,
            skip,
            page,
            limit,
            totalpages:Math.ceil(totalproduct/limit),
        } });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

module.exports = { createFullInvoice, getProducts };