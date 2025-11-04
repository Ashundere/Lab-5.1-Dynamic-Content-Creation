# Dynamic Shopping List App

This shopping list app takes input from the user and creates a dynamic cart.

### Description

This app will take your input and convert it into a shopping cartt. The list is dynamic and can be updated as more items are added. Prices are automatically adjusted when items are added and removed.

## Getting Started

### Dependencies

None!

### Authors

Devon Jones
Github: [@Ashundere](https://github.com/Ashundere)

## Version History

0.1
-Initial Release


## Acknowledgments

JS MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript


## Reflections
### How did you dynamically create and append new elements to the DOM?
I used createElement to create a new list item, which I gave a class and id to in order to easily grab them. Then I added them to the DOM using appendChild.
### What steps did you take to ensure accurate updates to the total price?
When creating the list item, I gave it a class equal to the price. Then I grabbed that class, converted it to a number, and added or subtracted it to the total.
### How did you handle invalid input for product name or price?
I created an if statement that would check that the price or name was input. And when creating the html input block I limited the input to being numbers for the price and text for the name.
### What challenges did you face when implementing the remove functionality?
I didn't have too much of a problem implementing the remove functionality. I just had it check for the button press, make sure it had a class of "remove-from-cart" and if so, it removed the item. Then it ran the updateTotalPrice function in order to make sure the price reflected the removal.