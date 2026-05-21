import { serve } from "bun";
import { and, asc, desc, eq, gte, like, lte, count } from "drizzle-orm";

import index from "./index.html";
import { db } from "./api/database";
import { transactions } from "./api/database/schema";

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/data": async (req) => {
      const trxs = await db.query.transactions.findMany();
      return Response.json(trxs);
    },

    "/api/transactions": async (req: Request) => {
      try {
        const url = new URL(req.url);

        const network = url.searchParams.get("network");
        const method = url.searchParams.get("method");
        const senderAddress = url.searchParams.get("senderAddress");
        const receiverAddress = url.searchParams.get("receiverAddress");
        const txHash = url.searchParams.get("txHash");
        const buyCurrency = url.searchParams.get("buyCurrency");
        const sellCurrency = url.searchParams.get("sellCurrency");
        const dateFrom = url.searchParams.get("dateFrom");
        const dateTo = url.searchParams.get("dateTo");
        const sortBy = url.searchParams.get("sortBy") || "date";
        const order = url.searchParams.get("order") || "desc";
        const page = Number(url.searchParams.get("page") || 1);
        const limit = Number(url.searchParams.get("limit") || 20);

        // const offset =
        //   page && limit ? (Number(page) - 1) * Number(limit) : null;

        const offset = (page - 1) * limit;
        const filters = [];

        if (network) {
          filters.push(eq(transactions.network, network));
        }

        if (method) {
          filters.push(eq(transactions.method, method));
        }

        if (senderAddress) {
          filters.push(like(transactions.senderAddress, `%${senderAddress}%`));
        }

        if (receiverAddress) {
          filters.push(
            like(transactions.receiverAddress, `%${receiverAddress}%`),
          );
        }

        if (txHash) {
          filters.push(like(transactions.txHash, `%${txHash}%`));
        }

        if (buyCurrency) {
          filters.push(eq(transactions.buyCurrency, buyCurrency));
        }

        if (sellCurrency) {
          filters.push(eq(transactions.sellCurrency, sellCurrency));
        }

        if (dateFrom) {
          filters.push(gte(transactions.date, new Date(dateFrom)));
        }

        if (dateTo) {
          filters.push(lte(transactions.date, new Date(dateTo)));
        }

        const sortableFields = {
          id: transactions.id,
          date: transactions.date,
          buyAmount: transactions.buyAmount,
          sellAmount: transactions.sellAmount,
          feeAmount: transactions.feeAmount,
          network: transactions.network,
          method: transactions.method,
        };

        const orderColumn =
          sortableFields[sortBy as keyof typeof sortableFields] ||
          transactions.date;

        // const data =
        //   limit && offset
        //     ? await db
        //         .select()
        //         .from(transactions)
        //         .where(filters.length ? and(...filters) : undefined)
        //         .orderBy(order === "asc" ? asc(orderColumn) : desc(orderColumn))
        //         .limit(Number(limit))
        //         .offset(Number(offset))
        //     : await db
        //         .select()
        //         .from(transactions)
        //         .where(filters.length ? and(...filters) : undefined)
        //         .orderBy(
        //           order === "asc" ? asc(orderColumn) : desc(orderColumn),
        //         );

        const data = await db
          .select()
          .from(transactions)
          .where(filters.length ? and(...filters) : undefined)
          .orderBy(order === "asc" ? asc(orderColumn) : desc(orderColumn))
          .limit(limit)
          .offset(offset);

        const totalResult = await db
          .select({
            count: count(),
          })
          .from(transactions)
          .where(filters.length ? and(...filters) : undefined);

        const total = totalResult[0]?.count || 0;

        return Response.json({
          data,
          pagination: {
            total,
            page,
            limit,
            totalPages: limit ? Math.ceil(total / Number(limit)) : 1,
          },
          filters: {
            network,
            method,
            senderAddress,
            receiverAddress,
            txHash,
            buyCurrency,
            sellCurrency,
            dateFrom,
            dateTo,
          },
          sorting: {
            sortBy,
            order,
          },
        });
      } catch (error) {
        console.error(error);

        return Response.json(
          {
            error: "Internal server error",
          },
          {
            status: 500,
          },
        );
      }
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
