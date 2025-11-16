const mongoose = require('mongoose');

const apiSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    url: {
        type: String,
        required: true
    },
    method: {
        type: String,
        required: true
    },
    parameters: {
        type: Object,
        required: true
    },
    headers: {
        type: Object,
        required: true
    },
    authType: {
        type: String,
        required: true
    },
    authToken: {
        type: String,
        required: true
    },
    body: {
        type: Object,
        required: true
    },
    response: {
        type: Object,
        // required: true
    },
    status: {
        type: Number,
        // required: true
    },
    timeout: {
        type: Number,
        // required: true
    },
    schedule: {
        type: String,
        // required: true
    },
    lastRunStatus: {
        type: Date,
        // required: true
    },
    lastResponseTime: {
        type: Number,
        // required: true
    },
    lastCheckedAt: {
        type: Date,
        // required: true
    },
    error: {
        type: String,
        // required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
})

const API = mongoose.model('API', apiSchema);

module.exports = API;