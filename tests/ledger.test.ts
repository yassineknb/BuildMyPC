import {test} from "node:test";
import assert from "node:assert/strict";
import {entry,totals,csv} from "../src/lib/ledger";
test("settlement uses paid commissions only, not click or delivery counts",()=>{
 const row={ref:"BM-1234",shop:"shop.ma",amount:100,kind:"paid",detail:"=SUM(12)"};
 const paid=entry(row)!;
 assert.equal(entry({...row,kind:"returned"})!.id,paid.id);
 assert.deepEqual(totals([paid,{...paid,kind:"delivered"},{...paid,kind:"returned"},{...paid,kind:"quote"},{...paid,kind:"expense",amount:20}]),{net:80,expenses:20,paid:100,pending:100});
 assert.ok(csv([paid]).includes("'=SUM"));
 for(const amount of [-1,NaN,Infinity])assert.equal(entry({...row,amount}),null);
 assert.equal(entry({...row,kind:"inquiry"}),null)
});
