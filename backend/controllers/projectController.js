const { PrismaClient } = require("../generated/prisma/client");
const logger = require("../helper/logger");
const prisma = new PrismaClient();

// ============================================== Project Start ====================================== //

exports.getProject = async (req, res) => {
    try {
        const projectData = await prisma.project.findFirst({
            select: {
                project_name: true,
                project_address: true,
                uuid: true,
            },
        });

        const projectDetails = projectData
            ? {
                project_name: projectData?.project_name,
                project_address: projectData?.project_address,
                uuid: projectData?.uuid,
            }
            : {};

        return res.status(200).json({
            status: "success",
            message: "Project details retrieved successfully",
            data: projectDetails,
        });
    } catch (error) {
        logger.error(`Get Project Error: ${error.message}, File: projectController-getProject`);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

exports.updateProject = async (req, res) => {
    const { project_name, project_address, uuid } = req.body;

    try {
        const existingProject = await prisma.project.findFirst({
            where: { uuid },
        });

        const dataToUpdate = {
            project_name,
            project_address,
        };

        if (!existingProject) {
            const newUuid = "CRMEMP" + Math.floor(100000000 + Math.random() * 900000000).toString();

            await prisma.project.create({
                data: {
                    uuid: newUuid,
                    ...dataToUpdate,
                },
            });
        } else {
            await prisma.project.update({
                where: { uuid },
                data: dataToUpdate,
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Project details saved successfully",
        });
    } catch (error) {
        logger.error(`Update Project Error: ${error.message}, File: projectController-updateProject`);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};



// ============================================== Block Start ====================================== //

exports.getBlock = async (req, res) => {
    const { page, limit = 5, searchQuery } = req.query;
    try {

        let offset = 0;
        if (page > 1) {
            offset = limit * (page - 1);
        }

        const searchCondition = {
            ...(searchQuery ? {
                block_name: {
                    contains: searchQuery,
                    mode: "insensitive",
                },
            } : {}),
        };

        const blockData = await prisma.block.findMany({
            where: searchCondition,
            select: {
                id: true,
                block_name: true,
                project_id: true,
                uuid: true,
            },
            take: parseInt(limit),
            skip: offset,
            orderBy: {
                created_at: "desc",
            }
        });

        const totalBlocks = await prisma.block.count({
            where: searchCondition
        });


        const blockDetails = blockData.map((ele) => ({
            id: ele?.id?.toString(),
            block_name: ele?.block_name,
            project_id: ele?.project_id?.toString(),
            uuid: ele?.uuid,
        }));

        return res.status(200).json({
            status: "success",
            message: "Block details retrieved successfully",
            data: blockDetails,
            totalBlocks: totalBlocks,
            totalPages: Math.ceil(totalBlocks / limit)
        });
    } catch (error) {
        logger.error(`Get Block Error: ${error.message}, File: projectController-getBlock`);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

exports.addBlock = async (req, res) => {
    const { block_name } = req.body;

    try {
        const existingBlock = await prisma.block.findFirst({
            where: {
                block_name: block_name,
            },
        });

        if (existingBlock) {
            return res.status(200).json({
                status: "error",
                message: "Block name already exists",
            });
        }

        const getProjectId = await prisma.project.findFirst({
            select: {
                id: true,
            },
        });

        if (!getProjectId) {
            return res.status(200).json({
                status: "error",
                message: "Project not found",
            });
        }

        const newUuid = "CRMEMP" + Math.floor(100000000 + Math.random() * 900000000).toString();

        await prisma.block.create({
            data: {
                uuid: newUuid,
                block_name: block_name,
                project_id: getProjectId.id,
            },
        });

        return res.status(200).json({
            status: "success",
            message: "Block details created successfully",
        });
    } catch (error) {
        logger.error(`Add Block Error: ${error.message}, File: projectController-addBlock`);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

exports.updateBlock = async (req, res) => {
    const { block_name, uuid } = req.body;

    try {
        const existingBlock = await prisma.block.findFirst({
            where: { uuid },
        });

        if (!existingBlock) {
            return res.status(200).json({
                status: "error",
                message: "Block not found",
            });
        }

        if (block_name) {
            const duplicateBlock = await prisma.block.findFirst({
                where: {
                    block_name: {
                        equals: block_name,
                    },
                    NOT: {
                        uuid: uuid,
                    },
                },
            });

            if (duplicateBlock) {
                return res.status(200).json({
                    status: "error",
                    message: "Block name already exists",
                });
            }
        }

        await prisma.block.update({
            where: { uuid },
            data: {
                block_name: block_name || existingBlock.block_name,
                project_id: existingBlock.project_id,
                updated_at: new Date(),
            },
        });

        return res.status(200).json({
            status: "success",
            message: "Block details updated successfully",
        });
    } catch (error) {
        logger.error(`Update Block Error: ${error.message}, File: projectController-updateBlock`);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

exports.deleteBlock = async (req, res) => {
    const { block_id } = req.body;
    try {
        if (!block_id) {
            return res.status(200).json({
                status: 'error',
                message: 'Block ID is required'
            });
        }

        const existingBlock = await prisma.block.findUnique({
            where: {
                id: parseInt(block_id)
            }
        });

        if (!existingBlock) {
            return res.status(200).json({
                status: 'error',
                message: 'Block not found'
            });
        }

        const deletedBlock = await prisma.block.delete({
            where: {
                id: parseInt(block_id)
            }
        });


        return res.status(200).json({
            status: 'success',
            message: 'Block deleted successfully',
        });
    } catch (error) {
        logger.error(`Delete Block Error: ${error.message}, File: projectController-deleteBlock`);
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error'
        });
    }
}

exports.getBlocksLabel = async (req, res) => {
    try {
        const blocks = await prisma.block.findMany({
            select: {
                id: true,
                block_name: true,
                uuid: true,
            },
            orderBy: {
                block_name: "asc",
            }
        });


        const blockLabels = blocks.map(block => ({
            label: block.block_name,
            value: block.id.toString(),
            id: block.id.toString(),
        }));

        return res.status(200).json({
            status: "success",
            message: "Block labels retrieved successfully",
            blocks: blockLabels,
        });
    } catch (error) {
        logger.error(`Get Block Label Error: ${error.message}, File: projectController-getBlocksLabel`);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

exports.getAllBlocksNames = async (req, res) => {
    try {
        const blocks = await prisma.block.findMany({
            select: {
                id: true,
                block_name: true,
            },
            orderBy: {
                block_name: "asc",
            }
        });


        const blockNames = blocks.map(block => ({
            name: block.block_name,
            id: block.id.toString(),
        }));

        return res.status(200).json({
            status: "success",
            message: "Block names retrieved successfully",
            blocks: blockNames,
        });
    } catch (error) {
        logger.error(`Get Block Names Error: ${error.message}, File: projectController-getAllBlocksNames`);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};