import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../services/EmployeeService';
import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';


const AddUpdateEmployeeComponent = () => {

    const [signalName, setSignalName] = useState('')
    const [bitLength, setBitLength] = useState('')
    const [byteOrder, setbyteOrder] = useState('')
    const [spos, setStartPosition] = useState('')
    const [ival, setInitialValue] = useState('')
    const [msgType, setMessageType] = useState('')
    const [isSecOc, setIsSecoc] = useState('')
    const [isE2e, setIsE2E] = useState('')
    const [interFaceName, setInterfaceName] = useState('')
    const [pduName, setPDUName] = useState('')
    const [pbit, setPDUBitLength] = useState('')
    const [ctime, setCyclicTime] = useState('')
    const [pdoName, setPDOName] = useState('')
    const [pdoBitLength, setPDOBitLength] = useState('')
    const [fname, setFrameName] = useState('')
    const [fbit, setFrameBitLength] = useState('')
    const [fbyte, setFrameByteLength] = useState('')
    const [min, setMin] = useState('')
    const [max, setMax] = useState('')
    const [offset, setOffset] = useState('')
    const [factor, setFactor] = useState('')
    const [enumeration, setEnumeration] = useState('')
    const [unit, setUnit] = useState('')
    const [adt, setADT] = useState('')
    const [sot, setSOT] = useState('')
    const [idt, setIdt] = useState('')
    const [txEcu, settxEcu] = useState('')
    const [rxEcu, setrxEcu] = useState('')
    const [txLDM, setTxLdm] = useState('')
    const [txBB, setTxBB] = useState('')
    const [txLF, setTxLF] = useState('')
    const [rxLDM, setRxLdm] = useState('')
    const [rxBB, setRxBB] = useState('')
    const [rxLF, setRxLF] = useState('')
    const [interfaceType, setInterfaceType] = useState('')
    const [rootComposition, setRootComposition] = useState('')
    const [txSWC, setTxSWC] = useState('')
    const [rxSWC, setRxSWC] = useState('')
    const [alineTime, setAlineTime] = useState('')
    const [e2eTransformer, setE2eTransformer] = useState('')
    const [invalidationPolicy, setInvalidationPolicy] = useState('')
    const history = useNavigate();
    const { id } = useParams();
    const signal = { signalName, bitLength }
    const [ise2eChecked, sete2eIsChecked] = useState(false);
    const [isSecOcChecked, setSecOcIsChecked] = useState(false);
    const [employees, setEmployees] = useState([]
    )
    const saveOrUpdateEmployee = (e) => {
        e.preventDefault();
        if (id) {
            EmployeeService.updateEmployee(id, signal).then((response) => {
                setEmployees(response.data)
                console.log("response data", response.data)
                window.location.href = "/employees";

            }).catch(error => {
                console.log(error)
            })

        } else {
            EmployeeService.createEmployee(signal).then((response) => {

                console.log(response.data)

                window.location.href = "/employees";

            }).catch(error => {
                console.log(error)
            })
        }

    }

    useEffect(() => {

        EmployeeService.getEmployeeById(id).then((response) => {
            setSignalName(response.data.signalName)
            setBitLength(response.data.bitLength)
            setbyteOrder(response.data.byteOrder)
            setStartPosition(response.data.spos)
            setInitialValue(response.data.ival)
            setMessageType(response.data.msgType)
            setIsSecoc(response.data.isSecOc)
            setIsE2E(response.data.isE2e)
            setInterfaceName(response.data.interFaceName)
            setPDUName(response.data.pduName)
            setPDOName(response.data.pdoName)
            setPDUBitLength(response.data.pbit)
            setPDOBitLength(response.data.pdoBitLength)
            setCyclicTime(response.data.ctime)
            setFrameName(response.data.fname)
            setFrameBitLength(response.data.fbit)
            setFrameByteLength(response.data.fbyte)
            setMin(response.data.min)
            setMax(response.data.max)
            setOffset(response.data.offset)
            setFactor(response.data.factor)
            setEnumeration(response.data.enumeration)
            setUnit(response.data.unit)
            setADT(response.data.adt)
            setSOT(response.data.sot)
            setIdt(response.data.idt)
            settxEcu(response.data.txEcu)
            setrxEcu(response.data.rxEcu)
            setTxLdm(response.data.txLDM)
            setTxBB(response.data.txBB)
            setTxLF(response.data.txLF)
            setRxLdm(response.data.rxLDMxLDM)
            setRxBB(response.data.rxBB)
            setRxLF(response.data.rxLF)
            setInterfaceType(response.data.interfaceType)

        }).catch(error => {
            console.log(error)
        })
    }, [])

    const title = () => {

        if (id) {
            return <h2 className="text-center">Update Employee</h2>
        } else {
            return <h2 className="text-center">Add Employee</h2>
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent default form submission behavior
        const formdata = new FormData(e.target)
        const SignalInfo = {}
        formdata.forEach(function (value, prop) {
            SignalInfo[prop] = value
        })
        const signal = e.target.value;
        console.log('json:', SignalInfo);
        console.log('e.target.value submitted:', e.target.signalName.value);
        // Here you would typically send formData to an API, save to local storage, etc.
        // signal = e.v
        EmployeeService.createEmployee(SignalInfo).then((response) => {

            window.location.href = "/employees";

        }).catch(error => {
            console.log(error)
        })
    };

    const handleChange = (event) => {
        setSecOcIsChecked(event.target.checked);
    };

    const handleChangeE2e = (event) => {
        sete2eIsChecked(event.target.checked);
    };





    return (
        <Container fluid className="full-viewport-height">
            <Form onSubmit={handleSubmit}>
                <div className="spec-section com-spec">
                    <div className="section-heading">COM Specification</div>
                    <Form.Group as={Row} className="mb-3 pt-1 align-items-center" controlId="comSpecRow1">
                        <Form.Label column sm={2} className="spec-label">
                            Signal Name
                        </Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="text" placeholder="signal" name="signalName" value={signalName} onChange={(e) => setSignalName(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">
                            Bit Length
                        </Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="text" placeholder="Bit Length" name="bitLength" value={bitLength}  onChange={(e) => setBitLength(e.target.value)}/>
                        </Col>

                        <Form.Label column sm={1} className="spec-label">
                            Byte Order
                        </Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="text" placeholder="Byte Order" name="byteOrder" value={byteOrder} onChange={(e) => setbyteOrder(e.target.value)}/>
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 pt-2 align-items-center" controlId="comSpecRow2">
                        <Form.Label column sm={2} className="spec-label">
                            Start Position
                        </Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="text" placeholder="Start Position" name="spos" value={spos} onChange={(e) => setStartPosition(e.target.value)}/>
                        </Col>

                        <Form.Label column sm={1} className="spec-label">
                            Initial Value
                        </Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="text" placeholder="Initial Value" name="ival" value={ival} onChange={(e) => setInitialValue(e.target.value)} />
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 pt-2" controlId="comSpecRow3">
                        <Form.Label column sm={2} className="spec-label">PDU Name</Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="text" placeholder="PDO Name" name="pdoName" value={pdoName} onChange={(e) => setPDOName(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">PDU Bit Length</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="number" placeholder="PDO Bit Length" name="pdoBitLength" value={pdoBitLength} onChange={(e) => setPDOBitLength(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">Cycle Time</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="number" placeholder="Cycle Time" name="ctime" value={ctime} onChange={(e) => setCyclicTime(e.target.value)} />
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 pt-2" controlId="comSpecRow4">
                        <Form.Label column sm={2} className="spec-label">Frame Name</Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="text" placeholder="Frame Name" name="fname" value={fname} onChange={(e) => setFrameName(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">Frame Byte Length</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="number" placeholder="Frame Byte Length" name="fbyte" value={fbyte} onChange={(e) => setFrameByteLength(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">Min</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="number" placeholder="Min" name="min" value={min} onChange={(e) => setMin(e.target.value)} />
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 pt-2" controlId="comSpecRow5">
                        <Form.Label column sm={2} className="spec-label">Max</Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="number" placeholder="Max" name="max" value={max} onChange={(e) => setMax(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">Offset</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="number" placeholder="Offset" name="offset" value={offset} onChange={(e) => setOffset(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">Factor</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="number" placeholder="Factor" name="factor" value={factor} onChange={(e) => setFactor(e.target.value)} />
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 pt-2" controlId="comSpecRow6">
                        <Form.Label column sm={2} className="spec-label">Enum</Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="text" placeholder="Enumeration" name="enumeration" value={enumeration} onChange={(e) => setEnumeration(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">Unit</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="text" placeholder="Unit" name="unit" value={unit} onChange={(e) => setUnit(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">ADT</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="text" placeholder="ADT" name="adt" value={adt} onChange={(e) => setADT(e.target.value)} />
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 pt-2" controlId="comSpecRow7">
                        <Form.Label column sm={2} className="spec-label">SOT</Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="text" placeholder="SOT" name="sot" value={sot} onChange={(e) => setSOT(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">IDT</Form.Label>
                        <Col sm={3}>
                            <Form.Control className="spec-input" type="text" placeholder="Implementation Type" name="idt" value={idt} onChange={(e) => setIdt(e.target.value)} />
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 pt-2 align-items-center" controlId="comSpecRow8">
                        <Col sm={2}>
                        </Col>
                        <Col sm={3} className="checkbox-inline">
                            <Form.Check type="checkbox" id="isSecOc" label="Is SecOc" name="isSecOc" checked={isSecOcChecked} onChange={handleChange} value={isSecOc} />
                        </Col>

                        <Col sm={3} className="checkbox-inline">
                            <Form.Check type="checkbox" id="isE2e" label="Is E2E" name="isE2e" checked={ise2eChecked} onChange={handleChangeE2e} />
                        </Col>
                    </Form.Group>

                </div>

                <div className="spec-section logical-spec">
                    <div className="section-heading">Logical Specification</div>

                    {/* Row 1: Tx LF Domain, Rx LF Domain */}
                    <Form.Group as={Row} className="mb-3 pt-3" controlId="logicalRow1">
                        <Form.Label column sm={2} className="spec-label">Tx LF Domain</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="Tx LF Domain" name="txLDM" value={txLDM} onChange={(e) => setTxLdm(e.target.value)} />
                        </Col>

                        <Form.Label column sm={2} className="spec-label">Rx LF Domain</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="Rx LF Domain" name="rxLDM" value={rxLDM} onChange={(e) => setRxLdm(e.target.value)} />
                        </Col>
                    </Form.Group>

                    {/* Row 2: Tx Building Block, Tx Logical Function */}
                    <Form.Group as={Row} className="mb-3 pt-2" controlId="logicalRow2">
                        <Form.Label column sm={2} className="spec-label">Tx Building Block</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="Tx Building Block" name="txBB" value={txBB} onChange={(e) => setTxBB(e.target.value)} />
                        </Col>

                        <Form.Label column sm={2} className="spec-label">Tx Logical Function</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="Tx Logical Function" name="txLF" value={txLF} onChange={(e) => setTxLF(e.target.value)} />
                        </Col>
                    </Form.Group>

                    {/* Row 3: Rx Building Block, Rx Logical Function */}
                    <Form.Group as={Row} className="mb-3 pt-2" controlId="logicalRow3">
                        <Form.Label column sm={2} className="spec-label">Rx Building Block</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="Rx Building Block" name="rxBB" value={rxBB} onChange={(e) => setRxBB(e.target.value)} />
                        </Col>

                        <Form.Label column sm={2} className="spec-label">Rx Logical Function</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="Rx Logical Function" name="rxLF" value={rxLF} onChange={(e) => setRxLF(e.target.value)} />
                        </Col>
                    </Form.Group>

                    {/* Row 4: Interface Type, Tx ECU, Rx ECU */}
                    <Form.Group as={Row} className="mb-3 pt-2" controlId="logicalRow4">
                        <Form.Label column sm={2} className="spec-label">Interface Type</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="text" placeholder="Interface Type" name="interfaceType" value={interfaceType} onChange={(e) => setInterfaceType(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">Tx ECU</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="text" placeholder="Tx ECU" name="txEcu" value={txEcu} onChange={(e) => settxEcu(e.target.value)} />
                        </Col>

                        <Form.Label column sm={1} className="spec-label">Rx ECU</Form.Label>
                        <Col sm={2}>
                            <Form.Control className="spec-input" type="text" placeholder="Rx ECU" name="rxEcu" value={rxEcu} onChange={(e) => setrxEcu(e.target.value)} />
                        </Col>
                    </Form.Group>

                </div>

                <div className="spec-section software-spec">
                    <div className="section-heading">Software Specification</div>

                    {/* Row 1: Root Composition, TxSWC */}
                    <Form.Group as={Row} className="mb-3 pt-3" controlId="softwareRow1">
                        <Form.Label column sm={2} className="spec-label">Root Composition</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="Root Composition" name="rootComposition" value={rootComposition} onChange={(e) => setRootComposition(e.target.value)} />
                        </Col>

                        <Form.Label column sm={2} className="spec-label">TxSWC</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="TxSWC" name="txSWC" value={txSWC} onChange={(e) => setTxSWC(e.target.value)} />
                        </Col>
                    </Form.Group>

                    {/* Row 2: RxSWC, Aline Time */}
                    <Form.Group as={Row} className="mb-3 pt-2" controlId="softwareRow2">
                        <Form.Label column sm={2} className="spec-label">RxSWC</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="RxSWC" name="rxSWC" value={rxSWC} onChange={(e) => setRxSWC(e.target.value)} />
                        </Col>

                        <Form.Label column sm={2} className="spec-label">Aline Time</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="number" placeholder="Aline Time" name="alineTime" value={alineTime} onChange={(e) => setAlineTime(e.target.value)} />
                        </Col>
                    </Form.Group>

                    {/* Row 3: E2E Transformer, Invalidation Policy */}
                    <Form.Group as={Row} className="mb-3 pt-2" controlId="softwareRow3">
                        <Form.Label column sm={2} className="spec-label">E2E Transformer</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="E2E Transformer" name="e2eTransformer" value={e2eTransformer} onChange={(e) => setE2eTransformer(e.target.value)} />
                        </Col>

                        <Form.Label column sm={2} className="spec-label">Invalidation Policy</Form.Label>
                        <Col sm={4}>
                            <Form.Control className="spec-input" type="text" placeholder="Invalidation Policy" name="invalidationPolicy" value={invalidationPolicy} onChange={(e) => setInvalidationPolicy(e.target.value)} />
                        </Col>
                    </Form.Group>

                </div>

                <Button variant="primary" type="submit" className="mt-4 mb-5">
                    Submit
                </Button>
            </Form>
        </Container>
    )
}

export default AddUpdateEmployeeComponent;