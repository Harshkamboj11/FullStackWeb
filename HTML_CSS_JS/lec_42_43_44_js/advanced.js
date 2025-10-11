//  Flatten a nested array


{
    let arr = [1, [2, [3, 4]], 5];

    let flat = arr.flat(2) //here '2' means two level deep flat

    console.log(flat)
}


// Remove duplicates from an array

{
    let arr = [1, 2, 2, 3, 4, 4, 5];

    let unique = [...new set(arr)]

    console.log(unique)
}


