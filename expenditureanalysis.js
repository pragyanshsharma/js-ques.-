/*
  Implement a function `calculateTotalSpentByCategory` which takes a list of transactions as parameter
  and return a list of objects where each object is unique category-wise and has total price spent as its value.
  transactions is an array where each
  Transaction - an object like 
        {
		id: 1,
		timestamp: 1656076800000,
		price: 10,
		category: 'Food',
		itemName: 'Pizza',
	}
  Output - [{ category: 'Food', totalSpent: 10 }] // Can have multiple categories, only one example is mentioned here
*/

/*we have given a transaction that looks like this :
Transaction - an object like 
        {
		id: 1,
		timestamp: 1656076800000,
		price: 10,
		category: 'Food',
		itemName: 'Pizza',
	}
    */
/*
  output:
   [
  { category: 'Food', totalSpent: 25 },
  { category: 'Clothing', totalSpent: 40 }
]
  */
function calculateTotalSpentByCategory(transactions) {
    const categoryTotalMap = {};                             //empty object to store totals
    //going through each transaction                    
    transactions.forEach((transaction) => {                //forEach → loops through every transaction one by one.
      const { category, price } = transaction;            //uses destructuring to pick out just the category and price from each transaction.
      //adds price to that category's total 
      /*If we already have that category in our “box” (categoryTotalMap), then add the price to the old total.
        If we don’t have it yet, then start it with this price. */
      if (category in categoryTotalMap) {
        categoryTotalMap[category] += price;
      } else {
        categoryTotalMap[category] = price;
      }
    });
    //Convert that map (object) into an array
    const result = [];
    for (const category in categoryTotalMap) {            //We loop through each key (category) inside categoryTotalMap
      result.push({ category, totalSpent: categoryTotalMap[category] });//Then we push an object into the result array with:category,totalSpent (the amount we summed up)
    }
    return result; //prints final array
  }
  
  module.exports = calculateTotalSpentByCategory;