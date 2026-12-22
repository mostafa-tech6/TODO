const mongoose  = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const todoSchema = new Schema({
    _id: ObjectId,
    projectId: ObjectId | null,
    title: {
        type:String,
        require:[true, 'Please Enter Title']
    },
    notes: {type:String},
    status: {
        type: String,
        enum:['todo', 'doing', 'done'],
        default: 'todo'
    }, 
    priority: {
        type: Number,
        enum:[1,2,3,4],
        default: 1
    },
    dueAt: {
        type:Date | null
    },
    reminderAt: {
        type:Date | null
    },
    estimateMinutes: {
        type:Number | null
    },
    labelIds: [ObjectId],
    subtasks: {
        _id: ObjectId,
        title: {
            type: String,
            require:[true , 'Please Enter Title']
        },
        done: {
            type: String,
            enum: ['false', 'true'],
            default: 'false'
        }
    },
    recurrence: {
        freq: {
            type: String,
            enum: ['Monthly', 'Weekly', 'Daily'],
            default: 'Weekly'
        },
        interval: 1,
        byWeekDay: [4],
        until: {
            type: Date | null
        }
    } | null,
    recurrenceParentId : ObjectId | null,
    competeAt: {type: Date |null},
    createdAt: {type:Date},
    updatedAt: {type:Date}
},{
    collection: 'todo'
})

const todoModel = mongoose.model('Todo',todoSchema);
module.exports = todoModel;