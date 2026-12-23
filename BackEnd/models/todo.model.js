const mongoose  = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = Schema.Types.ObjectId;

const todoSchema = new Schema({
    projectId: {
        type:ObjectId,
        default: null
    } ,
    title: {
        type:String,
        required:[true, 'Please Enter Title']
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
        type:Date,
        default: null
    },
    reminderAt: {
        type:Date,
        default: null
    },
    estimateMinutes: {
        type:Number,
        default: null
    },
    labelIds: [ObjectId],
    subtasks: {
        title: {
            type: String,
            required:[true , 'Please Enter Title']
        },
        done: {
            type: Boolean,
            default: false
        }
    },
    recurrence: {
        freq: {
            type: String,
            enum: ['Monthly', 'Weekly', 'Daily'],
            default: 'Weekly'
        },
        interval: {
            type: Number,
            default:1
        },
        byWeekDay: {
            type: [Number],
            default:[4]
        },
        until: {
            type: Date,
            default: null
        }
    },
    recurrenceParentId : {
        type: ObjectId,
        default: null
    },
    completedAt: {
        type: Date,
        default:null
    },
    createdAt: {type:Date},
    updatedAt: {type:Date}
},{
    collection: 'todo',
    timestamps: true
})

const todoModel = mongoose.model('Todo',todoSchema);
module.exports = todoModel;