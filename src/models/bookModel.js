const books = require("../data/books")

const findAll = () => {
    return books
}

const create = (book) => {
    usersList.push(book)

    return book
}

const findById = (id) => {
    return book.find( book => book.id === id )
}

const update = (id, data) => {
    const book = book.find( book => book.id === id )

    if (!book) return null

    if(data.title){
        book.title = data.title
    }

    if(data.title){
        book.title = data.title
    }


    return book
}

const remove = (id) =>// {
//     const index = usersList.findIndex( user => user.id === id )

//     if (index === -1) return null

//     const deletedUser = usersList[index]

//     usersList.splice(index, 1)

//     return deletedUser
// }

module.exports = {
    findAll,
    create,
    findById,
    update,
    // remove
}