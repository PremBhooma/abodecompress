import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Loadingoverlay, Modal } from "@nayeshdaggula/tailify";
import { useEmployeeDetails } from "../../zustand/useEmployeeDetails";
import dayjs from "dayjs";
import Backuprestore from "./Backuprestore";
import Settingsapi from "../../api/Settingsapi";
import Errorpanel from "../../shared/Errorpanel";
import Updatebackupschedule from "./Updatebackupschedule";
import TableLoadingEffect from "../../shared/Tableloadingeffect";

const Backup = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [backupData, setBackupData] = useState(null);
    const [backupSchedule, setBackupSchedule] = useState(null);
    const [updateBackupSchedule, setUpdateBackupSchedule] = useState(false);
    const openUpdateBackupSchedule = () => setUpdateBackupSchedule(true);
    const closeUpdateBackupSchedule = () => setUpdateBackupSchedule(false);

    const [resetData, setResetData] = useState(false);
    const openResetData = () => setResetData(true);
    const closeResetData = () => setResetData(false);

    const [backupRestore, setBackupRestore] = useState(false);
    const [backupRestoreValue, setBackupRestoreValue] = useState('');

    const openBackupRestore = (value) => {
        setBackupRestore(true);
        setBackupRestoreValue(value);
    }
    const closeBackupRestore = () => {
        setBackupRestore(false);
        setBackupRestoreValue('');
    }

    const { resetEmployeeAuthdetails } = useEmployeeDetails();

    async function getBackupRecords() {
        setIsLoading(true);

        Settingsapi.get("get-backup-records", {
            headers: {
                "Content-Type": "application/json",
                // 'Authorization': `Bearer ${access_token}`
            },
        })
            .then((response) => {
                const data = response.data;

                if (data.status === "error") {
                    setErrorMessage({
                        message: data.message,
                        server_res: data,
                    });
                    setBackupData(null);
                } else {
                    setBackupData(data?.data || {});
                    setErrorMessage("");
                }

                setIsLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching company info:", error);

                const finalResponse = {
                    message: error?.message || "Unknown error",
                    server_res: error?.response?.data || null,
                };

                setErrorMessage(finalResponse);
                setBackupData(null);
                setIsLoading(false);
            });
    }

    async function getBackupSchedule() {
        setIsLoading(true);

        Settingsapi.get("get-backup-schedule", {
            headers: {
                "Content-Type": "application/json",
                // 'Authorization': `Bearer ${access_token}`
            },
        })
            .then((response) => {
                const data = response.data;

                if (data.status === "error") {
                    setErrorMessage({
                        message: data.message,
                        server_res: data,
                    });
                    setBackupSchedule(null);
                } else {
                    setBackupSchedule(data?.data || {});
                    setErrorMessage("");
                }

                setIsLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching company info:", error);

                const finalResponse = {
                    message: error?.message || "Unknown error",
                    server_res: error?.response?.data || null,
                };

                setErrorMessage(finalResponse);
                setBackupSchedule(null);
                setIsLoading(false);
            });
    }

    useEffect(() => {
        getBackupRecords();
        getBackupSchedule()
    }, []);

    const refreshBackup = () => {
        getBackupRecords();
        getBackupSchedule()
    };

    const handleConfirmReset = () => {
        setIsLoading(true);
        Settingsapi.post('reset-data')
            .then((response) => {
                let data = response.data;
                if (data.status === 'error') {
                    toast.error(data.message);
                    setIsLoading(false);
                    return false;
                }
                // toast.success(data?.message);
                resetEmployeeAuthdetails();
                navigate("/login");
                setIsLoading(false);
                return;
            })
            .catch((error) => {
                setErrorMessage(error);
                setIsLoading(false);
                return false;
            });
    }

    return (
        <>
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 border border-[#ebecef] rounded-xl bg-white p-8">
                    <div className="flex justify-between items-center">
                        <div className="flex flex-col">
                            <p className="text-[18px] font-semibold">Data Reset</p>
                            <p className="text-sm font-normal text-gray-400">Click the reset button to clear all uploaded data and results.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={openResetData} className="text-[14px] font-semibold text-black bg-gray-100 hover:bg-gray-200 cursor-pointer rounded-md px-4 py-2">
                                Reset Data
                            </button>
                        </div>

                    </div>
                </div>
                {/* <div className="flex flex-col gap-4 border border-[#ebecef] rounded-xl bg-white p-8">
                    <div className="flex justify-between items-center">
                        <p className="text-[18px] font-semibold">Backup</p>
                        <div className="flex items-center gap-3">
                            <p className="text-sm text-gray-500 font-normal overflow-hidden break-words">Backup Schedule:</p>
                            {backupSchedule && <p className="text-sm font-semibold">{backupSchedule?.schedule}</p>}
                            <button onClick={openUpdateBackupSchedule} className="text-[14px] font-semibold text-black bg-gray-100 hover:bg-gray-200 cursor-pointer rounded-md px-4 py-2">
                                Update Schedule
                            </button>
                        </div>

                    </div>
                    <hr className="text-[#ebecef]" />

                    <div className="w-full relative overflow-x-auto border border-[#ebecef] rounded-md">
                        <table className="w-full table-fixed text-left border-collapse">
                            <thead className="border-b-[0.6px] border-b-[#ebecef]">
                                <tr className="w-full">
                                    <th scope="col" className="px-4 py-3 text-[#2B2B2B] text-[16px] font-[500] leading-[18px] w-[120px] sticky left-0 z-20 bg-white rounded-md border-r border-[#ebecef]">
                                        Ref Id
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-[#2B2B2B] text-[16px] font-[500] leading-[18px] w-[180px]">
                                        File Name
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-[#2B2B2B] text-[16px] font-[500] leading-[18px] w-[180px]">
                                        Backup Date
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-[#2B2B2B] text-[16px] font-[500] leading-[18px] w-[120px] sticky right-0 z-20 bg-white rounded-md border-l border-[#ebecef]">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading === false ? (
                                    backupData?.length > 0 ? (
                                        backupData?.map((ele, index) => (
                                            <tr key={index} className="border-b-[0.6px] border-b-[#ebecef] align-top">
                                                <td className="px-4 py-3 whitespace-normal break-words w-[120px] sticky left-0 z-10 bg-white border-r border-[#ebecef]">
                                                    <p className="text-[#4b5563] text-[13px] font-normal leading-[18px]">
                                                        {ele.uuid}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3 whitespace-normal break-words w-[180px]">
                                                    <p className=" text-[#4b5563] text-[13px] font-normal leading-[18px]">
                                                        {ele.backup_name}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3 whitespace-normal break-words w-[180px]">
                                                    <p className=" text-[#4b5563] text-[13px] font-normal leading-[18px]">
                                                        {dayjs(ele.created_at).format('DD MMM YYYY')}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3 whitespace-normal break-words w-[120px] sticky right-0 z-20 bg-white border-l border-[#ebecef]">
                                                    <div className="flex items-center gap-3">
                                                        <button onClick={() => openBackupRestore(ele)} className="text-[14px] font-semibold text-black bg-gray-100 hover:bg-gray-200 cursor-pointer rounded-md px-4 py-1">
                                                            Restore Data
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="text-center py-4">
                                                <p className="text-[#4A4D53CC] text-[14px] font-[400]">No data found</p>
                                            </td>
                                        </tr>
                                    )
                                ) : (
                                    <TableLoadingEffect colspan={4} tr={4} />
                                )}
                            </tbody>
                        </table>
                    </div>
                </div> */}
            </div>



            {errorMessage && <Errorpanel errorMessages={errorMessage} setErrorMessages={setErrorMessage} />}

            <Modal
                open={updateBackupSchedule}
                onClose={updateBackupSchedule}
                size="md"
                withCloseButton={false}
                centered
                containerClassName='addnewmodal'
            >
                {
                    updateBackupSchedule &&
                    <Updatebackupschedule
                        closeUpdateBackupSchedule={closeUpdateBackupSchedule}
                        refreshBackup={refreshBackup}
                        backupScheduleData={backupSchedule?.schedule}
                    />
                }
            </Modal>

            <Modal
                open={resetData}
                onClose={resetData}
                size="md"
                withCloseButton={false}
                centered
                containerClassName="addnewmodal"
            >
                {resetData && (
                    <div className="p-6 flex flex-col items-center text-center space-y-4">
                        <h2 className="text-xl font-semibold">
                            Reset Confirmation
                        </h2>
                        <p className="text-gray-600">
                            If you reset, all the data will be <span className="font-semibold text-red-500">permanently lost</span>.
                            <br />
                            If you want to continue, click the <span className="font-semibold">Confirm</span> button.
                        </p>

                        <div className="flex items-center justify-center gap-4 mt-4">
                            {!isLoading && (
                                <button
                                    onClick={closeResetData}
                                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-6 rounded-md cursor-pointer"
                                >
                                    Close
                                </button>
                            )}

                            {/* <button
                                onClick={handleConfirmReset}
                                className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-md cursor-pointer"
                            >
                                Confirm
                            </button> */}

                            <button
                                onClick={handleConfirmReset}
                                disabled={isLoading}
                                className={`flex items-center justify-center gap-2 ${isLoading
                                    ? "bg-red-400 cursor-not-allowed"
                                    : "bg-red-600 hover:bg-red-700"
                                    } text-white font-medium py-2 px-6 rounded-md cursor-pointer`}
                            >
                                {isLoading ? (
                                    <>
                                        <svg
                                            className="animate-spin h-5 w-5 text-white"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                            ></path>
                                        </svg>
                                        Loading...
                                    </>
                                ) : (
                                    "Confirm"
                                )}
                            </button>
                        </div>
                    </div>
                )}
            </Modal>


            <Modal
                open={backupRestore}
                onClose={backupRestore}
                size="lg"
                withCloseButton={false}
                centered
                containerClassName='addnewmodal'
            >
                {
                    backupRestore &&
                    <Backuprestore
                        closeBackupRestore={closeBackupRestore}
                        backupRestoreValue={backupRestoreValue}
                    />
                }
            </Modal>
        </>
    );
};

export default Backup;
